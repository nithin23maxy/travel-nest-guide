document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const form = document.getElementById('travel-form');
    const inputSection = document.getElementById('input-section');
    const dashboardSection = document.getElementById('dashboard-section');
    const backBtn = document.getElementById('back-btn');
    const budgetButtons = document.querySelectorAll('.budget-btn');
    const selectedBudgetInput = document.getElementById('selected-budget');
    const daysSelect = document.getElementById('days');
    const daysGroup = document.getElementById('days-group');

    // Dashboard Elements
    const displayPlace = document.getElementById('display-place');
    const displaySummary = document.getElementById('display-summary');
    const mockWeather = document.getElementById('mock-weather');
    const budgetBadge = document.getElementById('budget-badge');
    const stayBadge = document.getElementById('stay-badge');
    const bargainNote = document.getElementById('bargain-note');
    const bargainText = document.getElementById('bargain-text');
    const dayTabsContainer = document.getElementById('day-tabs-container');
    const timelineContainer = document.getElementById('timeline-container');
    const mapContainer = document.getElementById('interactive-map-container');



    let activeDay = 1;
    let selectedBudgetValue = '';

    // Handle Budget Buttons Click
    budgetButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Toggle Active Class
            budgetButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const val = button.getAttribute('data-value');
            selectedBudgetValue = val;
            selectedBudgetInput.value = val;

            // Handle Days Dropdown Logic
            if (val === '1000-2000') {
                // Force to 1 Day and lock select
                daysSelect.value = '1';
                daysSelect.disabled = true;
                
                // Add lock visual label if not present
                let lockIndicator = document.getElementById('days-lock-indicator');
                if (!lockIndicator) {
                    lockIndicator = document.createElement('span');
                    lockIndicator.id = 'days-lock-indicator';
                    lockIndicator.style.fontSize = '0.8rem';
                    lockIndicator.style.color = 'var(--accent)';
                    lockIndicator.style.marginLeft = '10px';
                    lockIndicator.textContent = '(Locked to 1 Day for this budget)';
                    daysGroup.querySelector('label').appendChild(lockIndicator);
                }
            } else {
                // Enable select & remove lock indicator
                daysSelect.disabled = false;
                const lockIndicator = document.getElementById('days-lock-indicator');
                if (lockIndicator) lockIndicator.remove();
                
                // Always update available days dropdown options based on selected budget
                const maxDaysAvailable = Object.keys(itineraries[val].days).length;
                const previousValue = daysSelect.value;
                daysSelect.innerHTML = '';
                for (let i = 1; i <= Math.min(3, maxDaysAvailable); i++) {
                    const opt = document.createElement('option');
                    opt.value = i;
                    opt.textContent = `${i} ${i === 1 ? 'Day' : 'Days'}`;
                    daysSelect.appendChild(opt);
                }
                
                // If previous value was valid, keep it. Otherwise default to maximum available days
                if (previousValue && parseInt(previousValue) <= maxDaysAvailable) {
                    daysSelect.value = previousValue;
                } else {
                    daysSelect.value = maxDaysAvailable.toString();
                }
            }
        });
    });

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!selectedBudgetValue) {
            alert('Please select a budget range first.');
            return;
        }

        const days = parseInt(daysSelect.value);
        const data = itineraries[selectedBudgetValue];

        if (!data) return;

        activeDay = 1; // reset to day 1
        buildDashboard(data, days);

        // Transition Screen
        inputSection.classList.remove('active');
        inputSection.classList.add('hidden');
        
        setTimeout(() => {
            dashboardSection.classList.remove('hidden');
            dashboardSection.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 300);
    });

    // Go Back Button
    backBtn.addEventListener('click', () => {
        dashboardSection.classList.remove('active');
        dashboardSection.classList.add('hidden');
        
        setTimeout(() => {
            inputSection.classList.remove('hidden');
            inputSection.classList.add('active');
        }, 300);
    });

    // Build Dashboard Data
    function buildDashboard(data, totalDays) {
        // Set Titles
        displayPlace.textContent = data.destination;
        displaySummary.textContent = `${totalDays} ${totalDays === 1 ? 'Day' : 'Days'} • ₹${selectedBudgetValue} Budget`;
        mockWeather.textContent = data.weather;

        // Set Stays Badges
        budgetBadge.textContent = `₹${selectedBudgetValue}`;
        stayBadge.textContent = data.stay;

        // Set Bargain Tip
        if (data.bargain) {
            bargainText.textContent = data.bargain;
            bargainNote.classList.remove('hidden');
        } else {
            bargainNote.classList.add('hidden');
        }

        // Render Day Navigation Tabs
        dayTabsContainer.innerHTML = '';
        if (totalDays > 1) {
            dayTabsContainer.style.display = 'flex';
            for (let d = 1; d <= totalDays; d++) {
                const tab = document.createElement('button');
                tab.className = `day-tab ${d === activeDay ? 'active' : ''}`;
                tab.textContent = `Day ${d}`;
                tab.addEventListener('click', () => {
                    activeDay = d;
                    document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
                    tab.classList.add('active');
                    renderTimeline(data.days[activeDay]);
                    renderMap(data.days[activeDay]);
                });
                dayTabsContainer.appendChild(tab);
            }
        } else {
            dayTabsContainer.style.display = 'none';
        }

        // Initial Render
        renderTimeline(data.days[activeDay]);
        renderMap(data.days[activeDay]);
    }

    // Render Timeline Checklist / Cards
    function renderTimeline(places) {
        timelineContainer.innerHTML = '';

        places.forEach((place, index) => {
            const item = document.createElement('div');
            item.className = `timeline-item ${index === 0 ? 'active' : ''}`;
            item.setAttribute('data-index', index);

            item.innerHTML = `
                <div class="timeline-marker"></div>
                <div class="timeline-card ${index === 0 ? 'active' : ''}">
                    <div class="timeline-icon">
                        <span class="material-symbols-rounded">${place.icon}</span>
                    </div>
                    <div class="timeline-content">
                        <h4>
                            ${place.name}
                            <span class="gps-span">${place.gps}</span>
                        </h4>
                        <p>${place.desc}</p>
                    </div>
                </div>
            `;

            // Card highlight synced with map hover/click
            item.addEventListener('click', () => {
                highlightPlace(index);
            });

            timelineContainer.appendChild(item);
        });
    }

    // Render Interactive Map SVG
    function renderMap(places) {
        mapContainer.innerHTML = '';

        // Create elements for SVG
        const width = 600;
        const height = 350;
        
        let svgContent = `<svg viewBox="0 0 ${width} ${height}" class="map-svg" xmlns="http://www.w3.org/2000/svg">`;
        
        // Define filters for glows
        svgContent += `
            <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>
        `;

        // Draw connections / route lines
        let pathD = '';
        places.forEach((place, index) => {
            const x = (place.x / 100) * width;
            const y = (place.y / 100) * height;
            if (index === 0) {
                pathD += `M ${x} ${y}`;
            } else {
                // Curved connection lines
                const prevX = (places[index - 1].x / 100) * width;
                const prevY = (places[index - 1].y / 100) * height;
                const midX = (prevX + x) / 2;
                const midY = (prevY + y) / 2 - 25; // arch control point
                pathD += ` Q ${midX} ${midY}, ${x} ${y}`;
            }
        });

        // Add Dotted Route Line
        svgContent += `<path d="${pathD}" class="route-path" />`;
        // Add Active Path (with drawing animation)
        svgContent += `<path d="${pathD}" class="active-route-path" />`;

        // Render Pin Circles & Labels
        places.forEach((place, index) => {
            const x = (place.x / 100) * width;
            const y = (place.y / 100) * height;
            const shortName = place.name.split(' (')[0]; // strip suffix

            svgContent += `
                <g class="map-pin-group ${index === 0 ? 'active' : ''}" id="map-pin-${index}" data-index="${index}">
                    <!-- Outer pulsating circle for active pin -->
                    <circle cx="${x}" cy="${y}" r="16" class="map-pin-glow" />
                    <!-- Solid pin base -->
                    <circle cx="${x}" cy="${y}" r="8" class="map-pin-circle" />
                    <!-- Attraction name label -->
                    <text x="${x}" y="${y - 18}" class="map-pin-text">${shortName}</text>
                    <!-- Coordinate text -->
                    <text x="${x}" y="${y + 16}" class="map-pin-gps">${place.gps.split(', ')[0]}</text>
                </g>
            `;
        });

        svgContent += `</svg>`;
        mapContainer.innerHTML = svgContent;

        // Register SVG click listeners
        const pins = mapContainer.querySelectorAll('.map-pin-group');
        pins.forEach(pin => {
            pin.addEventListener('click', () => {
                const idx = parseInt(pin.getAttribute('data-index'));
                highlightPlace(idx);
            });
        });
    }

    // Highlighting Sync Logic between list cards & map pins
    function highlightPlace(idx) {
        // Highlight timeline items
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            const card = item.querySelector('.timeline-card');
            if (index === idx) {
                item.classList.add('active');
                card.classList.add('active');
                card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                item.classList.remove('active');
                card.classList.remove('active');
            }
        });

        // Highlight map pins
        const pins = mapContainer.querySelectorAll('.map-pin-group');
        pins.forEach((pin, index) => {
            if (index === idx) {
                pin.classList.add('active');
            } else {
                pin.classList.remove('active');
            }
        });
    }
});
