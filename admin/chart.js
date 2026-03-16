
// let url = "https://6995a99db081bc23e9c3fe0c.mockapi.io/product";
// const ctx = document.getElementById('myChart');

// async function getData() {
//     try {
//         let res = await fetch(url);
//         let data = await res.json();
//         renderData(data);
//     } catch (error) {
//         console.log(error);
//     }
// }

// function renderData(data) {

//     const dataChart = {
//         labels: data.map(item => item.gameName),
//         datasets: [
//             {
//                 label: 'game rate',
//                 data: data.map(item => item.gameRate),
//                 fill: false,
//                 borderColor: '#c210fe',
//                 tension: 0.1
//             },
//             {
//                 label: 'game price',
//                 data: data.map(item => item.gamePrice),
//                 fill: false,
//                 borderColor: '#c21f',
//                 tension: 0.1
//             }
//         ]
//     };

//     new Chart(ctx, {  
//         type: 'line',
//         data: dataChart,
//     });
// }

// getData();
const ctx = document.getElementById('myChart');
new Chart(ctx, {
    type: "bar",
    data: {
        labels: ["January", "February", "March", "April", "May", "June", "July"],
        datasets: [
            {
                label: "Dataset 1",
                data: [420, 400, 220, 147, 980, 735, 44],
                backgroundColor: "#FED0EEB2"
            },
            {
                label: "Dataset 2",
                data: [435, 820, 130, 500, 230, 350, 160],
                backgroundColor: "#D0E8FFB2"
            },

        ]
    }
});

const ctx1 = document.getElementById('myChart1')

new Chart(ctx1, {
    type: "bar",
    data: {
        labels: ["January", "February", "March", "April", "May", "June", "July"],
        datasets: [
            {
                label: "Dataset 1",
                data: [-730, -550, 330, 930, -360, -550, 500],
                backgroundColor: "#FBE38EB2"
            },
            {
                label: "Dataset 2",
                data: [780, -880, 370, 250, 430, 300, 80],
                backgroundColor: "#DBAEFFB2"
            },

        ]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        plugins: {
            legend: {
                display: false
            },
        },
    }
});


const ctx2 = document.getElementById('myChart2');
new Chart(ctx2, {
    type: 'line',
    data: {
        labels: ["January", "February", "March", "April", "May", "June", "July"],
        datasets: [
            {
                label: "Dataset 1",
                data: [-650, -450, 200, 50, 550, -250, -600],
                borderColor: "#FBE38EB2",
                backgroundColor: "#FBE38EB2",
                tension: 0,
                pointRadius: 10,
                pointHoverRadius: 12
            },
            {
                label: "Dataset 2",
                data: [-900, 0, 550, 420, -850, -450, -620],
                borderColor: "#9A89FFB2",
                backgroundColor: "#9A89FFB2",
                yAxisID: 'y1',
                tension: 0,
                pointRadius: 10,
                pointHoverRadius: 12
            }
        ]
    },
    options: {
        scales: {
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                min: -800,
                max: 600,
                grid: {
                    drawOnChartArea: true,
                },
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                min: -1000,
                max: 800,
                grid: {
                    drawOnChartArea: false,
                },
            },
        }
    }
});

const ctx3 = document.getElementById('myChart3');

    new Chart(ctx3, {
        type: 'doughnut',
        data: {
            labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
            datasets: [{
                label: 'My Dataset',
                data: [12, 19, 3, 5, 2, 3],
                backgroundColor: [
                    '#FED0EEB2',
                    '#D0E8FFB2',
                    '#FBE38EB2',
                    '#A9F4D0B2',
                    '#DBAEFFB2',
                    '#FDD09FB2'
                ],
                borderWidth: 1,
                hoverOffset: 4
            }]
        },
    });



const ctx4 = document.getElementById('myChart4');

new Chart(ctx4, {
    type: 'bar',
    data: {
        labels: ["January", "February", "March", "April", "May", "June", "July"],
        datasets: [
            {
                label: "Dataset 1",
                data: [-250, -750, 100, 700, -380, 50, -120],
                backgroundColor: "#FEAEAEB2"
            },
            {
                label: "Dataset 2",
                data: [-400, -600, -900, 400, -500, -700, 620],
                backgroundColor: "#A9F4D0B2"
            },
            {
                label: "Dataset 3",
                data: [-150, -150, 450, -680, 620, 50, 350],
                backgroundColor: "#AEC9FEB2"
            }
        ]
    },
    options: {
        responsive: true,
        scales: {
            x: {
                stacked: true
            },
            y: {
                stacked: true,
                min: -1500,
                max: 1500
            }
        }
    }
});


const ctx5 = document.getElementById('myChart5');
new Chart(ctx5, {
    type: 'line',
    data: {
        labels: ["January", "February", "March", "April", "May", "June", "July"],
        datasets: [
            {
                label: "Dataset 1",
                data: [-900, 950, 400, 80, -100, -350, 450],
                borderColor: "#F9EEB1",
                backgroundColor: "#F9EEB1",
                pointRadius: 10,
                tension: 0 
            },
            {
                label: "Dataset 2",
                data: [-910, -450, -680, -520, -200, -530, 0],
                borderColor: "#C4B5FF", 
                backgroundColor: "#C4B5FF",
                pointRadius: 10,
                tension: 0
            }
        ]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                min: -1000,
                max: 1000,
            }
        }
    }
});

const ctx6 = document.getElementById('myChart6');
new Chart(ctx6, {
    type: 'pie', 
    data: {
        labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
        datasets: [
            {
                label: "Dataset 1",
                data: [300, 450, 100, 150, 40, 120], 
                backgroundColor: [
                    "#FFCDD2",
                    "#D1E9FF", 
                    "#FFF1B8",
                    "#C1F4E0", 
                    "#D1C4E9", 
                    "#FFE0B2"  
                ],
                hoverOffset: 4
            }
        ]
    },
    options: {
        responsive: true,
    }
});


