class AboutPage {
  constructor(contentDiv) {
    this.aboutPageContent = contentDiv;
  }

  setAbout() {
    const aboutDiv = document.createElement("div");
    aboutDiv.classList.add("about-div");

    const header = document.createElement("h1");
    header.textContent = "About Us"
    const para = document.createElement("p");
    para.textContent = "Kelisa’s is the world’s leading quick service restaurant chain with more than 36,000 restaurants worldwide, serving more than 70 million customers daily in over 100 countries. In Malaysia, Kelisa's serves over 13.5 million customers a month in more than 370 restaurants nationwide. Kelisa's employs more than 15,000 Malaysians in its restaurants across the country, providing career, training and development opportunities."

    aboutDiv.appendChild(header);
    aboutDiv.appendChild(para);

    this.aboutPageContent.appendChild(aboutDiv);
  }

}

export const aboutPage = new AboutPage(document.getElementById("content"));