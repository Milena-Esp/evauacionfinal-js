// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.

// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn

    let grades = [7,8,5,9,5,0];
    let teachers = ["Miss Keyri", "Teacher Emerson","Teacher Kevin", "Miss Blaqui"];
    let subjects =["Computing", "English","Values"];

    let gradeInput = document.getElementById("gradeInput");
    let output = document.getElementById("output");
    let showGradesBtn = document.getElementById("showGradesBtn");
    let averageBtn = document.getElementById("averageBtn");
    let searchGradeBtn = document.getElementById("searchGradeBtn");
    let teachersBtn = document.getElementById("teachersBtn");
    let bestGradeBtn = document.getElementById("bestGradeBtn");

//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.

// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output

    output.textContent=" ";
    

    for (let index = 0; index < grades.length, index ++ )(
        let grades 
    ) 

//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla

    output.textContent=" ";

    let = 0 
    
//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"

    output.textContent=" ";

    let found = true

//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"

    teachers.onclick{

    }

    output.textContent=" ";

//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta

    output.textContent= " ";

    let highest = "grades";

    grades [7,10,8,9];
    