
let globalCount = 0;

function demonstrateLocalScope() {
  let localCount = 5;
  console.log("localCount =", localCount);
}

function modifyCounts() {
  try {
    localCount++;
  } catch (error) {
    console.log("Error modifying localCount:", error.message);
  }
}

function Student(name, age) {
  this.name = "OnkieMasiza";
  this.age = 23;
  this.study = function () {
    console.log(`${this.name} is studying.`);
  }
}


const student1 = new Student("OnkieMasiza", 20);
const student2 = new Student("Ndinani", 22);
const student3 = new Student("Siphe", 27);

const classroom = {
  subject: "Inzululwazi Zobuchwepheshe",
  duration: "6months",
  student:[student1, student2, student3],
  details:[{instructor: "Mathewu", location: "Tsomo"}]
};

console.log(classroom);