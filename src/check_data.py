
import pandas as pd

df = pd.read_csv(
    "dataset/cleaned_student_gpa_dataset.csv"
)

print("STUDENTS PER MAJOR")
print(df["major"].value_counts().to_string())

print("\nAVERAGE STUDENTS PER MAJOR:")
print(round(len(df) / df["major"].nunique(), 2))

print("\nUNIVERSITY AVERAGE RANGE:")
print(df["university_average"].describe())
