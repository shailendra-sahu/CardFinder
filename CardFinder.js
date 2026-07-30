const users = [
  {
    name: "Rahul",
    pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    bio: "Frontend Developer",
  },
  {
    name: "Priya",
    pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    bio: "UI/UX Designer",
  },
  {
    name: "Aman",
    pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    bio: "Full Stack Developer",
  },
  {
    name: "Sneha",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    bio: "React Developer",
  },
  {
    name: "Arjun",
    pic: "https://images.unsplash.com/photo-1504593811423-6dd665756598",
    bio: "Backend Developer",
  },
  {
    name: "Neha",
    pic: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    bio: "Graphic Designer",
  },
];

const cards = document.querySelector(".cards");
const inp = document.querySelector(".inp");

function showUsers(arr) {
  cards.innerHTML = "";

  arr.forEach((user) => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = user.pic;
    img.className = "bg-img";

    const blurredLayer = document.createElement("div");
    blurredLayer.className = "blurred-layer";
    blurredLayer.style.backgroundImage = `url(${user.pic})`;

    const content = document.createElement("div");
    content.className = "content";

    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const para = document.createElement("p");
    para.textContent = user.bio;

    content.append(heading, para);
    card.append(img, blurredLayer, content);
    cards.appendChild(card);
  });
}

showUsers(users);

inp.addEventListener("input", () => {
  const search = inp.value.toLowerCase();

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().startsWith(search),
  );

  if (filteredUsers.length === 0) {
    document.querySelector(".cards").innerHTML = `
      <div class="no-card">
        <h2>No Card Found</h2>
      </div>
    `;
  } else {
    showUsers(filteredUsers);
  }
});
