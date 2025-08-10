// Chart Configuration and Functions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all charts on the page
    initCharts();
});

function initCharts() {
    // Main prediction chart
    const predictionCtx = document.getElementById('prediction-chart');
    if (predictionCtx) {
        new Chart(predictionCtx, {
            type: 'line',
            data: {
                labels: Array(10).fill().map((_, i) => `Round ${i+1}`),
                datasets: [{
                    label: 'Predicted Multiplier',
                    data: generateRandomData(10, 1, 5),
                    borderColor: '#4a6bff',
                    backgroundColor: 'rgba(74, 107, 255, 0.1)',
                    tension: 0.4,
                    borderWidth: 2
                }, {
                    label: 'Actual Multiplier',
                    data: generateRandomData(10, 1, 5),
                    borderColor: '#ff6b6b',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    tension: 0.4,
                    borderWidth: 2
                }]
            },
            options: getChartOptions('Multiplier Value')
        });
    }

    // Accuracy chart
    const accuracyCtx = document.getElementById('accuracy-chart');
    if (accuracyCtx) {
        new Chart(accuracyCtx, {
            type: 'bar',
            data: {
                labels: ['Last Hour', 'Today', 'This Week', 'All Time'],
                datasets: [{
                    label: 'Accuracy Rate',
                    data: [85.3, 87.1, 88.6, 89.2],
                    backgroundColor: [
                        'rgba(74, 107, 255, 0.7)',
                        'rgba(74, 107, 255, 0.7)',
                        'rgba(74, 107, 255, 0.7)',
                        'rgba(74, 107, 255, 0.7)'
                    ],
                    borderColor: [
                        'rgba(74, 107, 255, 1)',
                        'rgba(74, 107, 255, 1)',
                        'rgba(74, 107, 255, 1)',
                        'rgba(74, 107, 255, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: getChartOptions('Accuracy %', false)
        });
    }
}

function getChartOptions(title, showLegend = true) {
    return {
        responsive: true,
        plugins: {
            legend: {
                display: showLegend,
                position: 'top',
            },
            title: {
                display: !!title,
                text: title,
                font: {
                    size: 16
                }
            },
            tooltip: {
                mode: 'index',
                intersect: false
            }
        },
        scales: {
            y: {
                beginAtZero: false
            }
        },
        animation: {
            duration: 1000
        }
    };
}

function generateRandomData(count, min, max) {
    return Array(count).fill().map(() => (Math.random() * (max - min) + min).toFixed(2));
}

// Update chart data periodically
function updateChartData(chart, min, max) {
    if (chart && chart.data) {
        chart.data.datasets.forEach(dataset => {
            dataset.data = generateRandomData(dataset.data.length, min, max);
        });
        chart.update();
    }
}
