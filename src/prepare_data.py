 
import pandas as pd
from pathlib import Path

# 1. Define the project paths
PROJECT_DIR = Path(__file__).resolve().parent.parent

INPUT_FILE = PROJECT_DIR / "dataset" / "student_gpa_dataset.csv"
OUTPUT_FILE = PROJECT_DIR / "dataset" / "cleaned_student_gpa_dataset.csv"

# 2. Load the dataset
df = pd.read_csv(INPUT_FILE)

print("===== DATA PREPARATION =====")

# 3. Check that all required columns exist
required_columns = [
    "senior_mark",
    "secondary_branch",
    "major",
    "university_average"
]

for column in required_columns:
    if column not in df.columns:
        raise ValueError(f"Missing column: {column}")

print("All required columns exist!")

# 4. Convert marks into numbers
df["senior_mark"] = pd.to_numeric(
    df["senior_mark"], errors="coerce"
)

df["university_average"] = pd.to_numeric(
    df["university_average"], errors="coerce"
)

# 5. Clean text columns
for column in ["secondary_branch", "major"]:
    df[column] = df[column].astype("string").str.strip()

# 6. Remove incomplete records
df = df.dropna(subset=required_columns)

# 7. Keep marks within the valid range
df = df[
    df["senior_mark"].between(0, 100)
    & df["university_average"].between(0, 100)
]

# 8. Remove duplicate records
df = df.drop_duplicates()

# 9. Save the cleaned dataset
df.to_csv(OUTPUT_FILE, index=False)

print("\n===== RESULTS =====")
print("Number of students:", len(df))
print("Number of majors:", df["major"].nunique())
print("Number of branches:", df["secondary_branch"].nunique())

print("\nCleaned dataset saved successfully!")
