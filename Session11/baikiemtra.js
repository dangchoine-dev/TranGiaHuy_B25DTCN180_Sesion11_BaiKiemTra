let students = [
  { id: 1, name: "Nguyen Van A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Tran Thi B", score: 4.2, gender: "Nu" },
  { id: 3, name: "Le Van C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Pham Thi D", score: 5.5, gender: "Nu" },
  { id: 5, name: "Hoang Van E", score: 4.8, gender: "Nam" },
];

const hocsinhgioi = students.filter((student) => student.score >= 8);
console.log(hocsinhgioi);
const greatStudents_v2 = hocsinhgioi.map((student) => {
  return student.name;
});
console.log(greatStudents_v2);
const weakStudentCheck = students.some((student) => student.score < 4.0);
if (weakStudentCheck) {
  console.log("Co hoc sinh yeu");
} else {
  console.log("Khong co hoc sinh yeu");
}