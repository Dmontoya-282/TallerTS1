const seriesTable = document.getElementById("series-table");
const averageSeasons = document.getElementById("average-seasons");

function showSeries() {
  let totalSeasons = 0;

  series.forEach(serie => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${serie.id}</td>
      <td><a href="${serie.url}" target="_blank">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    `;
    totalSeasons += serie.seasons;
    seriesTable.appendChild(row);
  });

  const avg = (totalSeasons / series.length).toFixed(2);
  averageSeasons.innerHTML = `El promedio de temporadas es: <strong>${avg}</strong>`;
}

showSeries();
