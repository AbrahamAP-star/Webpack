const $links = document.getElementById('links')
const $name = document.querySelector('h1')

const data = {
  name: "Abraham",
  nickname: "abrahamcode",
  description: "Software Developer",
  avatar: "...",
  social: [
    {
      name: "twitter",
      url: "https://twitter.com/",
      username: "",
    },
    {
      name: "instagram",
      url: "https://instagram.com/",
      username: "",
    },
  ],
  links: [
    {
      name: "Abrham's Blog",
      url: "https://example.com/",
      color: "red",
      emoji: "📖",
    },
    {
      name: "podcast",
      url: "https://example.com/",
      color: "yellow",
      emoji: "💬",
    },
  ],
  footer: "",
};

const main = () => {
  let name = document.createTextNode(data?.name);
  $name.innerHTML = ''; 
  $name.appendChild(name);

  let links = data?.links.map(link => {
    return `
      <div class="bg-gray-200 px-4 py-5 w-full flex justify-between">
         <a class="text-sm font-bold text-gray-600 text-center hover:text-gray-800" href="${link.url}" target="_blank" style="color: ${link.color};">
          ${link.name}
         </a>
         <span>${link.emoji}</span>
      </div>`;
    }).join('');
    let newItem = document.createElement('section');
    newItem.innerHTML = links;
    $links.appendChild(newItem);
    $name.appendChild(name);
};

main();

     