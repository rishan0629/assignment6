function calculateGrade() {

    // 1. Get input using prompt()
    let sub1 = parseFloat(prompt("Enter marks for Subject 1:"));
    let sub2 = parseFloat(prompt("Enter marks for Subject 2:"));
    let sub3 = parseFloat(prompt("Enter marks for Subject 3:"));
    let sub4 = parseFloat(prompt("Enter marks for Subject 4:"));
    let sub5 = parseFloat(prompt("Enter marks for Subject 5:"));

    // 2. Calculate total
    let total = sub1 + sub2 + sub3 + sub4 + sub5;

    // 3. Calculate average
    let average = total / 5;

    // 4. Grade calculation using if-else
    let grade;

    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // 5. Display result using alert()
    alert(
        "Total Marks: " + total +
        "\nAverage Marks: " + average +
        "\nGrade: " + grade
    );
}