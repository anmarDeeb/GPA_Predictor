 
import joblib
import pandas as pd
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent.parent
MODEL_FILE = PROJECT_DIR / "models" / "best_model.pkl"

model = joblib.load(MODEL_FILE)

def predict_student_average(senior_mark, secondary_branch, major):

    student = pd.DataFrame({
        "senior_mark": [float(senior_mark)],
        "secondary_branch": [secondary_branch.strip()],
        "major": [major.strip()]
    })

    prediction = model.predict(student)[0]

    return round(float(prediction), 2)
