
document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule-container');
    const searchBar = document.getElementById('search-bar');
    let talks = [];

    fetch('talks.json')
        .then(response => response.json())
        .then(data => {
            talks = data;
            renderSchedule(talks);
        });

    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredTalks = talks.filter(talk => 
            talk.category.some(category => category.toLowerCase().includes(searchTerm))
        );
        renderSchedule(filteredTalks);
    });

    function renderSchedule(talksToRender) {
        scheduleContainer.innerHTML = '';
        let currentTime = new Date();
        currentTime.setHours(10, 0, 0, 0);

        const formatTime = (date) => {
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        };

        talksToRender.forEach((talk, index) => {
            const startTime = new Date(currentTime);
            const endTime = new Date(startTime.getTime() + talk.duration * 60000);

            const scheduleItem = document.createElement('div');
            scheduleItem.classList.add('schedule-item');

            scheduleItem.innerHTML = `
                <div class="time">${formatTime(startTime)} - ${formatTime(endTime)}</div>
                <h2>${talk.title}</h2>
                <div class="speakers">${talk.speakers.join(', ')}</div>
                <div class="category">
                    ${talk.category.map(cat => `<span>${cat}</span>`).join('')}
                </div>
                <p>${talk.description}</p>
            `;
            scheduleContainer.appendChild(scheduleItem);

            currentTime = new Date(endTime.getTime());

            if (index === 1) { // Lunch break after the 2nd talk
                const lunchBreak = new Date(currentTime.getTime() + 60 * 60000);
                const breakElement = document.createElement('div');
                breakElement.classList.add('schedule-item', 'break');
                breakElement.innerHTML = `<div class="time">${formatTime(currentTime)} - ${formatTime(lunchBreak)}</div><div>Lunch Break</div>`;
                scheduleContainer.appendChild(breakElement);
                currentTime = lunchBreak;
            } else if (index < talksToRender.length - 1) {
                const nextTalkTime = new Date(currentTime.getTime() + 10 * 60000);
                const breakElement = document.createElement('div');
                breakElement.classList.add('schedule-item', 'break');
                breakElement.innerHTML = `<div class="time">${formatTime(currentTime)} - ${formatTime(nextTalkTime)}</div><div>Break</div>`;
                scheduleContainer.appendChild(breakElement);
                currentTime = nextTalkTime;
            }
        });
    }
});
