function calculateBMI() {

    let height = document.getElementById("height").value;

    let weight = document.getElementById("weight").value;

    if(height === "" || weight === "") {

        alert("Please enter height and weight");

        return;
    }

    let meter = height / 100;

    let bmi = weight / (meter * meter);

    bmi = bmi.toFixed(2);

    document.getElementById("bmiResult").innerHTML =
    "BMI: " + bmi;

    let status = "";

    if(bmi < 18.5) {

        status = "Underweight";

    } else if(bmi <= 24.9) {

        status = "Healthy";

    } else if(bmi <= 29.9) {

        status = "Overweight";

    } else {

        status = "Obese";
    }

    document.getElementById("bmiStatus").innerHTML =
    "Status: " + status;

    updateChart();
}

function checkWater() {

    let water = document.getElementById("water").value;

    if(water === "") {

        alert("Enter water intake");

        return;
    }

    if(water >= 8) {

        document.getElementById("waterResult").innerHTML =
        "Excellent hydration!";

    } else {

        document.getElementById("waterResult").innerHTML =
        "Drink more water.";
    }

    updateChart();
}

function checkSteps() {

    let steps = document.getElementById("steps").value;

    if(steps === "") {

        alert("Enter steps");

        return;
    }

    if(steps >= 10000) {

        document.getElementById("stepResult").innerHTML =
        "Daily goal achieved!";

    } else {

        document.getElementById("stepResult").innerHTML =
        "Walk a little more.";
    }

    updateChart();
}

function checkHeartRate() {

    let heart = document.getElementById("heart").value;

    if(heart === "") {

        alert("Please enter heart rate");

        return;
    }

    heart = Number(heart);

    if(heart >= 60 && heart <= 100) {

        document.getElementById("heartResult").innerHTML =
        "Heart rate is normal.";

    } else if(heart < 60) {

        document.getElementById("heartResult").innerHTML =
        "Heart rate is low.";

    } else {

        document.getElementById("heartResult").innerHTML =
        "Heart rate is high.";
    }

    updateChart();
}

function toggleTheme() {

    document.body.classList.toggle("dark-mode");
}

const ctx = document.getElementById('healthChart');

let healthChart = new Chart(ctx, {

    type: 'bar',

    data: {

        labels: ['Water', 'Steps', 'Heart Rate'],

        datasets: [{

            label: 'Health Data',

            data: [0, 0, 0],

            borderWidth: 1
        }]
    },

    options: {

        responsive: true,

        scales: {

            y: {

                beginAtZero: true
            }
        }
    }
});

function updateChart() {

    let water =
    document.getElementById("water").value || 0;

    let steps =
    document.getElementById("steps").value || 0;

    let heart =
    document.getElementById("heart").value || 0;

    healthChart.data.datasets[0].data =
    [water, steps, heart];

    healthChart.update();
}