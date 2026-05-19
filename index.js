// Initialize dashboard components when all local script files have fully loaded
window.addEventListener('load', function() {
    BindGraph();
    populateFilters();
});

// Attach interactive click listeners to Year buttons to toggle state and refresh chart
const yearBtns = document.querySelectorAll('.year-btn');
yearBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        yearBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        BindGraph();
    });
});

// Parse raw data inputs and render the Highcharts column graph
function BindGraph() {
    const chartDataInput = document.getElementById('ContentPlaceHolder1_hfChartData');
    const drillDownDataInput = document.getElementById('ContentPlaceHolder1_hfDrillDownData');
    
    if (!chartDataInput || !drillDownDataInput) return;
    
    try {
        const chartData = JSON.parse(chartDataInput.value);
        const drillDownData = JSON.parse(drillDownDataInput.value);

        Highcharts.chart('container', {
            chart: {
                type: 'column',
                backgroundColor: 'transparent',
                style: {
                    fontFamily: "'Inter', sans-serif"
                },
                events: {
                    drilldown: function(e) {
                        this.setTitle({ text: e.point.name + ' Details' });
                    },
                    drillup: function(e) {
                        this.setTitle({ text: 'Research Publication Analytics' });
                    }
                }
            },
            title: {
                text: 'Research Publication Analytics',
                style: {
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#333'
                }
            },
            subtitle: {
                text: 'Cluster → Institution → Department',
                style: {
                    color: '#888'
                }
            },
            xAxis: {
                type: 'category',
                labels: {
                    style: {
                        fontSize: '13px',
                        fontWeight: '500'
                    }
                },
                lineColor: '#e2e8f0',
                tickColor: '#e2e8f0'
            },
            yAxis: {
                title: {
                    text: 'Publication Count',
                    style: {
                        color: '#888',
                        fontWeight: '500'
                    }
                },
                gridLineColor: '#f1f5f9',
                gridLineDashStyle: 'Dash'
            },
            legend: {
                enabled: false
            },
            plotOptions: {
                series: {
                    borderWidth: 0,
                    borderRadius: 8,
                    dataLabels: {
                        enabled: true,
                        format: '{point.y}',
                        style: {
                            fontWeight: '700',
                            textOutline: 'none',
                            color: '#333333'
                        }
                    },
                    animation: {
                        duration: 1000,
                        easing: 'easeOutBounce'
                    }
                }
            },
            tooltip: {
                headerFormat: '<span style="font-size:12px;font-weight:600;color:#888">{series.name}</span><br>',
                pointFormat: '<span style="color:{point.color};font-weight:600">{point.name}</span>: <b>{point.y}</b><br/>',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderColor: '#e2e8f0',
                borderRadius: 8,
                shadow: true,
                style: {
                    padding: '12px'
                }
            },
            colors: [
                {
                    linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                    stops: [
                        [0, '#ff4d4d'],
                        [1, '#DD1717']
                    ]
                },
                {
                    linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                    stops: [
                        [0, '#2ae9a9'],
                        [1, '#1cc88a']
                    ]
                },
                {
                    linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                    stops: [
                        [0, '#5ce1e6'],
                        [1, '#36b9cc']
                    ]
                },
                {
                    linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                    stops: [
                        [0, '#fcd25a'],
                        [1, '#f6c23e']
                    ]
                },
                {
                    linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                    stops: [
                        [0, '#f86f60'],
                        [1, '#e74a3b']
                    ]
                },
                {
                    linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                    stops: [
                        [0, '#986df2'],
                        [1, '#6f42c1']
                    ]
                }
            ],
            series: [{
                name: 'Cluster',
                colorByPoint: true,
                data: chartData
            }],
            drilldown: {
                activeAxisLabelStyle: {
                    textDecoration: 'none',
                    color: '#333333',
                    fontWeight: '600'
                },
                activeDataLabelStyle: {
                    textDecoration: 'none',
                    color: '#333333',
                    fontWeight: '700'
                },
                breadcrumbs: {
                    position: {
                        align: 'right'
                    },
                    buttonTheme: {
                        fill: '#f8f9fc',
                        stroke: '#e2e8f0',
                        'stroke-width': 1,
                        r: 4,
                        style: {
                            color: '#DD1717',
                            fontWeight: '600'
                        },
                        states: {
                            hover: {
                                fill: '#e2e8f0'
                            }
                        }
                    }
                },
                series: drillDownData
            },
            credits: {
                enabled: false
            }
        });
    } catch (e) {
        console.error("Error parsing or rendering Highcharts data: ", e);
    }
}

// Parse hierarchical data to dynamically populate Institution and Department filters
function populateFilters() {
    const drillDownDataInput = document.getElementById('ContentPlaceHolder1_hfDrillDownData');
    if (!drillDownDataInput) return;
    
    try {
        const drillDownData = JSON.parse(drillDownDataInput.value);
        const instituteSelect = document.getElementById('ddlInstitute');
        const departmentSelect = document.getElementById('ddlDepartment');
        
        if (instituteSelect) {
            const institutions = [];
            drillDownData.forEach(level => {
                if (level.name === 'Institution' && level.data) {
                    level.data.forEach(inst => {
                        institutions.push({
                            id: inst.drilldown,
                            name: inst.name
                        });
                    });
                }
            });
            
            institutions.forEach(inst => {
                const option = document.createElement('option');
                option.value = inst.id;
                option.textContent = inst.name;
                instituteSelect.appendChild(option);
            });
        }
        
        if (departmentSelect) {
            const departments = [];
            drillDownData.forEach(level => {
                if (level.name === 'Department' && level.data) {
                    level.data.forEach(dept => {
                        if (!departments.find(d => d.name === dept.name)) {
                            departments.push({
                                id: dept.drilldown,
                                name: dept.name
                            });
                        }
                    });
                }
            });
            
            departments.forEach(dept => {
                const option = document.createElement('option');
                option.value = dept.id;
                option.textContent = dept.name;
                departmentSelect.appendChild(option);
            });
        }
    } catch (e) {
        console.error("Error dynamically populating option filters: ", e);
    }
}
