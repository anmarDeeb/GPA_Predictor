import os
from pathlib import Path

import joblib
import pandas as pd
from flask import Flask, jsonify, render_template, request

PROJECT_DIR = Path(__file__).resolve().parent
MODEL_FILE = PROJECT_DIR / "models" / "best_model.pkl"
DATA_FILE = PROJECT_DIR / "DataSet" / "cleaned_student_gpa_dataset.csv"


def load_options():
    try:
        model = joblib.load(MODEL_FILE)
        encoder = model.named_steps["preprocessor"].named_transformers_[
            "categorical"
        ].named_steps["encoder"]
        branches = sorted(str(v) for v in encoder.categories_[0])
        majors = sorted(str(v) for v in encoder.categories_[1])
        if branches and majors:
            return branches, majors, True
    except Exception:
        pass

    df = pd.read_csv(DATA_FILE)
    branches = sorted(str(v).strip() for v in df["secondary_branch"].dropna().unique())
    majors = sorted(str(v).strip() for v in df["major"].dropna().unique())
    return branches, majors, False


def load_stats():
    df = pd.read_csv(DATA_FILE)
    return {
        "students": int(len(df)),
        "branches": int(df["secondary_branch"].nunique()),
        "majors": int(df["major"].nunique()),
        "avg_senior": round(float(df["senior_mark"].mean()), 1),
        "avg_university": round(float(df["university_average"].mean()), 1),
    }


def load_chart_data(df):
    branch_counts = (
        df.groupby("secondary_branch").size().sort_values(ascending=False)
    )
    major_stats = df.groupby("major").agg(
        avg_gpa=("university_average", "mean"),
        count=("university_average", "size"),
    )
    top_majors = (
        major_stats[major_stats["count"] >= 5]
        .sort_values("avg_gpa", ascending=False)
        .head(8)
        .reset_index()
    )
    return {
        "stats": {
            "students": int(len(df)),
            "branches": int(df["secondary_branch"].nunique()),
            "majors": int(df["major"].nunique()),
            "avg_senior": round(float(df["senior_mark"].mean()), 1),
            "avg_university": round(float(df["university_average"].mean()), 1),
        },
        "branches": [
            {"name": str(name), "count": int(count)}
            for name, count in branch_counts.items()
        ],
        "top_majors": [
            {
                "name": str(row["major"]),
                "avg_gpa": round(float(row["avg_gpa"]), 1),
                "count": int(row["count"]),
            }
            for _, row in top_majors.iterrows()
        ],
        "scatter": [
            {
                "senior_mark": float(row["senior_mark"]),
                "university_average": float(row["university_average"]),
                "branch": str(row["secondary_branch"]),
            }
            for _, row in df.iterrows()
        ],
        "source": "real_dataset",
    }


def error_response(message, code, status):
    return jsonify({"error": message, "code": code}), status


def create_app():
    app = Flask(__name__)
    branches, majors, model_available = load_options()
    stats = load_stats()

    @app.route("/")
    def index():
        return render_template(
            "index.html",
            branches=branches,
            majors=majors,
            stats=stats,
            model_available=model_available,
        )

    @app.route("/predict", methods=["POST"])
    def predict():
        payload = request.get_json(silent=True)
        if not isinstance(payload, dict):
            return error_response("Invalid JSON payload.", "invalid_json", 400)

        try:
            senior_mark = float(payload.get("senior_mark"))
        except (TypeError, ValueError):
            return error_response("Senior mark must be a number.", "invalid_mark", 400)

        if senior_mark != senior_mark or not 0 <= senior_mark <= 100:
            return error_response(
                "Senior mark must be between 0 and 100.", "invalid_mark", 400
            )

        branch = payload.get("secondary_branch")
        major = payload.get("major")
        if not isinstance(branch, str) or branch.strip() not in branches:
            return error_response("Unknown secondary branch.", "invalid_branch", 400)
        if not isinstance(major, str) or major.strip() not in majors:
            return error_response("Unknown university major.", "invalid_major", 400)

        try:
            from src.predict import predict_student_average
            prediction = predict_student_average(senior_mark, branch, major)
        except FileNotFoundError:
            return error_response("Prediction model is unavailable.", "model_missing", 503)
        except Exception:
            return error_response("Prediction could not be computed.", "prediction_error", 500)

        return jsonify({
            "prediction": prediction,
            "senior_mark": senior_mark,
            "secondary_branch": branch.strip(),
            "major": major.strip(),
        })

    @app.route("/data")
    def data():
        return jsonify(load_chart_data(pd.read_csv(DATA_FILE)))

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", 5000)), debug=False)
