import "./assets/style.css"
import { aboutPage } from "./modules/about-content.js"

import homePageImageSource from "./assets/img/kelisa.jpg"
import kayaToastImageSource from "./assets/img/kaya-toast-and-eggs.webp"
import rotiCanaiImageSource from "./assets/img/roti-canai.jpg"
import kopiAisImageSource from "./assets/img/kopi-ais.jpg"
import miloAisImageSource from "./assets/img/milo-ais.jpg"
import rendangDagingImageSource from "./assets/img/rendang-daging.jpg"
import biryaniKambingImageSource from "./assets/img/biryani-kambing.jpg"
import tehMasalaImageSource from "./assets/img/teh-masala.JPG"
import puErhTeaImageSource from "./assets/img/pu-erh-tea.webp"
import supKambingImageSource from "./assets/img/sub-kambing.jpg"
import ipohChickenSoupImageSource from "./assets/img/ipoh-chicken-soup.jpg"
import honeyLemonTeaImageSource from "./assets/img/honey-lemon-tea.jpg"
import cocaColaImageSource from "./assets/img/coca-cola.webp"
import kelisaAboutImageSource from "./assets/img/kelisa-about.jpg"

class Index {
  constructor(contentDiv) {
    this.homePageContent = contentDiv;
    this.pageTab = "home";
  }

  navigateToTab(tab) {
    if (tab === "home") {
      this.loadHomePage();
    } else {
      this.loadAboutPage();
    }
  }

  setHomePageImage() {
    const homePageImage = document.createElement("img");
    homePageImage.src = homePageImageSource;
    homePageImage.title = "Picture of a Kelisa";
    homePageImage.alt = "Picture of a Kelisa;"

    this.homePageContent.appendChild(homePageImage);
  }

  createMenuSection(className, headerText, items) {
    const sectionDiv = document.createElement("div");
    sectionDiv.classList.add(className);

    const header = document.createElement("h1");
    header.textContent = headerText;

    const itemsDiv = document.createElement("div");
    itemsDiv.classList.add(`${className}-items`);

    const fragment = document.createDocumentFragment();
    items.forEach(
      item => {
        const itemImage = document.createElement("img");
        itemImage.src = item.source;
        itemImage.title = `Picture of ${item.name}`;
        itemImage.alt = `Picture of ${item.name}`;

        fragment.appendChild(itemImage);
      }
    )
    itemsDiv.appendChild(fragment);

    sectionDiv.appendChild(header);
    sectionDiv.appendChild(itemsDiv);

    return sectionDiv;
  }

  setMenu() {
    const menuDiv = document.createElement("div");
    menuDiv.classList.add("menu");

    const breakfastItems = [
      { source: kayaToastImageSource, name: "Kaya Toast with Half Boiled Eggs" },
      { source: rotiCanaiImageSource, name: "Roti Canai" },
      { source: kopiAisImageSource, name: "Kopi Ais" },
      { source: miloAisImageSource, name: "Milo Ais" }
    ];

    const lunchItems = [
      { source: rendangDagingImageSource, name: "Rice with Daging Rendang" },
      { source: biryaniKambingImageSource, name: "Lamb Briyani" },
      { source: tehMasalaImageSource, name: "Chai Masala" },
      { source: puErhTeaImageSource, name: "Chinese Tea" }
    ];

    const dinnerItems = [
      { source: supKambingImageSource, name: "Sup Kambing" },
      { source: ipohChickenSoupImageSource, name: "Ipoh Chicken Soup Noodles" },
      { source: honeyLemonTeaImageSource, name: "Honey Lemon Tea" },
      { source: cocaColaImageSource, name: "Coca-Cola" }
    ];

    const breakfastDiv = this.createMenuSection("breakfast", "Breakfast", breakfastItems);
    const lunchDiv = this.createMenuSection("lunch", "Lunch", lunchItems);
    const dinnerDiv = this.createMenuSection("dinner", "Dinner", dinnerItems);

    let menuChildren = [breakfastDiv, lunchDiv, dinnerDiv]
    const fragment = document.createDocumentFragment();
    menuChildren.forEach(
      child => {
        fragment.appendChild(child);
      }
    )
    menuDiv.appendChild(fragment);

    this.homePageContent.appendChild(menuDiv);
  }

  setScehdule() {
    const scheduleDiv = document.createElement("div");
    scheduleDiv.classList.add("schedule");

    const header = document.createElement("h1");
    header.textContent = "Operating Hours";

    const hoursDiv = document.createElement("div");
    hoursDiv.classList.add("hours");
    
    const everydayHeader = document.createElement("h2");
    everydayHeader.textContent = "Everyday"

    const breakfastPara = document.createElement("p");
    breakfastPara.textContent = "Breakfast: 9:00AM - 11:00AM";

    const lunchPara = document.createElement("p");
    lunchPara.textContent = "Lunch: 11:00AM - 5:00PM";

    const dinnerPara = document.createElement("p");
    dinnerPara.textContent = "Dinner: 5:00PM - 9:00PM";

    const reserveButton = document.createElement("button");
    reserveButton.id = "reserve-button";
    reserveButton.textContent = "Make a Reservation";

    let hoursChildren = [everydayHeader, breakfastPara, lunchPara, dinnerPara]
    const fragment = document.createDocumentFragment();
    hoursChildren.forEach(
      child => {
        fragment.appendChild(child);
      }
    )
    hoursDiv.appendChild(fragment);

    scheduleDiv.appendChild(header);
    scheduleDiv.appendChild(hoursDiv);
    scheduleDiv.appendChild(reserveButton);

    this.homePageContent.appendChild(scheduleDiv);
  }

  loadHomePage() {
    this.homePageContent.innerHTML = "";
    this.setHomePageImage();
    this.setMenu();
    this.setScehdule();
  }

  loadAboutPage() {
    this.homePageContent.innerHTML = "";
    aboutPage.setAbout();

    const imageNode = document.createElement("img");
    imageNode.src = kelisaAboutImageSource;
    imageNode.classList.add("about-kelisa");
    this.homePageContent.appendChild(imageNode);
  }
}

var index = new Index(document.getElementById("content"));
index.loadHomePage();
document.querySelector(".home-tab").addEventListener("click", () => index.navigateToTab("home"));
document.querySelector(".about-tab").addEventListener("click", () => index.navigateToTab("about"));