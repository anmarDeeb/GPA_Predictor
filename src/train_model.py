 
import pandas as pd
import numpy as np
import joblib

from pathlib import Path
from sklearn.model_selection import train_test_split, KFold, cross_val_score
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestRegressor, ExtraTreesRegressor
from sklearn.linear_model import Ridge
from sklearn.dummy import DummyRegressor
from sklearn.metrics import mean_absolute_error, r2_score

PROJECT_DIR = Path(__file__).resolve().parent.parent
DATA_FILE = PROJECT_DIR / "dataset" / "cleaned_student_gpa_dataset.csv"
MODEL_DIR = PROJECT_DIR / "models"
MODEL_DIR.mkdir(exist_ok=True)

df = pd.read_csv(DATA_FILE)

X = df[["senior_mark", "secondary_branch", "major"]]
y = df["university_average"]

numeric_features = ["senior_mark"]
categorical_features = ["secondary_branch", "major"]

preprocessor = ColumnTransformer([
    ("numeric", SimpleImputer(strategy="median"), numeric_features),
    ("categorical", Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("encoder", OneHotEncoder(handle_unknown="ignore"))
    ]), categorical_features)
])

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

algorithms = {
    "Ridge Regression": Ridge(alpha=10),
    "Random Forest": RandomForestRegressor(
        n_estimators=200,
        min_samples_leaf=3,
        random_state=42
    ),
    "Extra Trees": ExtraTreesRegressor(
        n_estimators=200,
        min_samples_leaf=3,
        random_state=42
    ),
    "Baseline": DummyRegressor(strategy="mean")
}

cv = KFold(n_splits=5, shuffle=True, random_state=42)

results = []
best_model = None
best_cv_mae = float("inf")
best_name = ""

for name, algorithm in algorithms.items():

    pipeline = Pipeline([
        ("preprocessor", preprocessor),
        ("model", algorithm)
    ])

    scores = cross_val_score(
        pipeline,
        X_train,
        y_train,
        cv=cv,
        scoring="neg_mean_absolute_error"
    )

    cv_mae = -scores.mean()
    results.append((name, cv_mae))

    print(name, "CV MAE:", round(cv_mae, 2))

    if cv_mae < best_cv_mae:
        best_cv_mae = cv_mae
        best_model = pipeline
        best_name = name

# Train the selected model
best_model.fit(X_train, y_train)

# Evaluate once on the untouched test set
predictions = best_model.predict(X_test)

test_mae = mean_absolute_error(y_test, predictions)
test_r2 = r2_score(y_test, predictions)

print("\n===== FINAL RESULTS =====")
print("Best model:", best_name)
print("Cross-validation MAE:", round(best_cv_mae, 2))
print("Test MAE:", round(test_mae, 2))
print("Test R2:", round(test_r2, 3))

joblib.dump(best_model, MODEL_DIR / "best_model.pkl")

print("\nBest model saved successfully!")
