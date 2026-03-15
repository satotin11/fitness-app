document.getElementById("save").addEventListener("click", () => {
  const exercise = document.getElementById("exerciseSelect").value;
  const weight = document.getElementById("weight").value;
  const reps = document.getElementById("reps").value;
  const sets = document.getElementById("sets").value;

  const record = {
    exercise,
    weight,
    reps,
    sets,
    date: new Date().toLocaleString()
  };

  const data = JSON.parse(localStorage.getItem("training") || "[]");
  data.push(record);
  localStorage.setItem("training", JSON.stringify(data));

  display();
});

function display() {
  const data = JSON.parse(localStorage.getItem("training") || "[]");
  const list = document.getElementById("list");

  list.innerHTML = data
    .map(d => `<p>${d.date}：${d.exercise} / ${d.weight}kg × ${d.reps}回 × ${d.sets}セット</p>`)
    .join("");
}

display();
