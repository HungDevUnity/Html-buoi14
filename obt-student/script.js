let student = {
name: "Nguyen Van A",
age: 20,
gender: "male",
scores: { math: 8, english: 7, science: 9 }
};

function averageScores(scoresObj) {
const values = Object.values(scoresObj);
if (values.length === 0) return 0;
const sum = values.reduce((acc, v) => acc + v, 0);
return sum / values.length;
}

function processStudent(s) {
const name = s.name;
const age = s.age;

const avg = averageScores(s.scores);
s.address = "Ha Noi";

delete s.gender;

return {
name,
age,
average: avg,
resultObject: s
};
}

function renderResult(res) {
const out = document.getElementById('output');
out.innerHTML = '';


const nameRow = document.createElement('div');
nameRow.className = 'output-row';
nameRow.innerHTML = `<span class="output-label">Tên:</span> ${res.name}`;


const ageRow = document.createElement('div');
ageRow.className = 'output-row';
ageRow.innerHTML = `<span class="output-label">Tuổi:</span> ${res.age}`;


const avgRow = document.createElement('div');
avgRow.className = 'output-row';
avgRow.innerHTML = `<span class="output-label">Điểm trung bình:</span> ${res.average.toFixed(2)}`;


const objRow = document.createElement('pre');
objRow.className = 'card';
objRow.textContent = 'Object sau khi cập nhật:\n' + JSON.stringify(res.resultObject, null, 2);


out.appendChild(nameRow);
out.appendChild(ageRow);
out.appendChild(avgRow);
out.appendChild(objRow);
}


document.getElementById('runBtn').addEventListener('click', () => {
const res = processStudent(student);
renderResult(res);
console.log('Kết quả:', res);
});
