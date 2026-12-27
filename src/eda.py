 
import pandas as pd
import matplotlib.pyplot as plt
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent.parent

df = pd.read_csv(
    PROJECT_DIR / "dataset" / "cleaned_student_gpa_dataset.csv"
)

# Relationship between high-school and university marks
print("Correlation:")
print(
    df["senior_mark"].corr(df["university_average"])
)

plt.figure(figsize=(9, 6))

plt.scatter(
    df["senior_mark"],
    df["university_average"],
    alpha=0.6
)

plt.xlabel("High School Mark")
plt.ylabel("University Cumulative Average")
plt.title("High School Mark vs University Average")

plt.grid(True)
plt.tight_layout()
plt.show()
