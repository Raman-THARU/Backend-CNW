let students = [
    { id: 1, name: "Rinku", course: "BTech", branch: "CSE" },
    { id: 2, name: "Rohit", course: "BCSIT", branch: "Civil" },
    { id: 3, name: "Virat", course: "BTech", branch: "CSE" },
    { id: 4, name: "Mukesh", course: "BTech", branch: "Mechanical" },
    { id: 5, name: "Aksar", course: "BTech", branch: "Civil" },
    { id: 6, name: "Suman", course: "BCA", branch: "IT" },
    { id: 7, name: "Ankit", course: "BSc", branch: "Physics" },
    { id: 8, name: "Pooja", course: "BCA", branch: "IT" },
    { id: 9, name: "Neha", course: "BTech", branch: "ECE" },
    { id: 10, name: "Amit", course: "BTech", branch: "Civil" },
    { id: 11, name: "Kiran", course: "BCSIT", branch: "CSE" },
    { id: 12, name: "Sunil", course: "BTech", branch: "Mechanical" },
    { id: 13, name: "Ramesh", course: "BSc", branch: "Math" },
    { id: 14, name: "Sita", course: "BTech", branch: "Computer" },
    { id: 15, name: "Gopal", course: "BTech", branch: "CSE" },
  ];

//  1- WAP to filter and print only those students who statisfy either of the following conditions:
// - Course is BTech and Branch is CSE
// - COurse is BCSIT and Branch is Civil

// let result = students.filter((student) =>
//     (student.course === "BTech" && student.branch === "CSE") ||
//     (student.course === "BCSIT" && student.branch === "Civil")
// );

// {
//     students.filter((s) => (s.course === "BTech" && s.branch === "CSE") || (s.course === "BCSIT" && s.branch === "Civil" )).map((s) => console.log(s.name))
// }

// console.log(result);

// 2- Using the students array, count the number of students in each branch, and display the result in an object.

// let result = students.reduce((acc, student) => {
//   acc[student.branch] = (acc[student.branch] || 0) +1;

//   return acc;
// }, {});

// console.log(result);

{
  console.log("--------------------------")
  let branchCount = {}
  students.forEach((s) => (branchCount[s.branch] = (branchCount[s.branch] || 0) +1 ))
  console.log(branchCount)
}

// 3- WAP to find students who share the same branch but are from different courses.

// let result = [];

// for (let i = 0; i < students.length; i++){
//   for (let j = i + 1; j < students.length; j++){

//     if(
//       students[i].branch === students[j].branch &&
//       students[i].course !== students[j].course
//     ){
//       result.push({
//         student1: students[i].name,
//         student2: students[j].name,
//         branch: students[i].branch,
//         course1: students[i].course,
//         course2: students[j].course
//       });
//     } 
//   }
// }

// console.log(result);
{
  console.log("------------")
  students.forEach((s, i) => {
    console.log(s, i + 1)
    students.slice(i+1).forEach((s2) => {
      if(s.branch ===s2.branch && s.course !== s2.course)
        console.log(`${s.name} and ${s2.name}---${s2.branch}`)
    })
  })
  console.log("------------------")
}


// 4- WAP to find the branch which has the maximum number of students.

// let branchCount = students.reduce((acc, student) => {
//   acc[student.branch] = (acc[student.branch] || 0) +1;

//   return acc;
// }, {});

// let result = Object.entries(branchCount).reduce((max, current) => {
//   return current[1] > max[1] ? current : max;
// });

// console.log(result);

{
  let maxBranch = ""
  let maxCount = 0
  for (let branch in branchCount) {
    if (branchCount[branch] > maxCount){
      maxCount = branchCount[branch]
      maxBranch = branch
    }
  }
  console.log(maxBranch, "--------", maxCount)

  // method-2
  let reduceData = Object.keys(branchCount).reduce((a, b) => {
    branchCount[a] > branchCount[b] ? a : b
    // if (branchCount[a] > branchCount[b]){
    //   return a
    // } else {
    //   return b
    // }
  })
  console.log(reduceData, ":", branchCount[reduceData])
}

// 5- WAP to sort students first by course and then by name.

// let result = [...students].sort((a, b) => {

//   if (a.course !== b.course) {
//     return a.course.localeCompare(b.course);
//   }

//   return a.name.localeCompare(b.name);
// });

// console.log(result);

{
  console.log("------------")
  students.sort((a, b) => 
    a.course !== b.course ? a.course > b.course ? 1: -1 : a.name > b.name ? 1 : -1
  //   {
  //   if (a.course > b.course) {
  //     return 1
  //   } else if (a.course < b.course){
  //     return -1
  //   }
  //   if (a.name > b.name) {
  //     return 1
  //   } else if (a.name < b.name){
  //     return -1
  //   }
  // }
).map((s) => console.log(`${s.name}--${s.course}`))
  console.log("------------")
  students.sort((a,b) => a.course.localeCompare(b.course) || a.name.localeCompare(b.name)
).map((s) => console.log(`${s.name}--${s.course}`))
  console.log("------------")
}