fetch("events.json")
.then((response) => response.json())
.then((events) => {
    const list + document.querySelector("#starred");
    events.forEach((event) +> {
        const listItem = document.createElement("li");
        item.textContent = '${event.name} - starred $[event.starred]';
        list.appendChild(listItem);
    });
});