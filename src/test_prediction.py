 
from predict import predict_student_average

result = predict_student_average(
    senior_mark=90,
    secondary_branch="علمي",
    major="Computer Science"
)

print("Predicted university average:", result, "/ 100")
