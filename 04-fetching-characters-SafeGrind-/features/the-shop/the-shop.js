"use strict";

import { ITEMS } from "../../constants/items.js";
import { PLAYER_ONE } from "../../constants/player.js";
// generating layout dynamically
ITEMS.forEach((item) => {
  const container = $("<div>").addClass("product-container");

  // item title and description
  const info = $("<div>")
    .addClass("product-info")
    .append($("<h2>").text(item.title.toUpperCase()))
    .append($("<p>").text(item.description));

  // item image
  const image = $("<div>")
    .addClass("product-image")
    .append($("<img>").attr("data-src", item.image).attr("alt", item.title));

  // displays the stars depending on the rating
  const stars = $("<div>").addClass("stars");
  const roundedRating = Math.round(item.rating.rate * 2) / 2;
  for (let i = 1; i <= 5; i++) {
    if (i <= roundedRating) stars.append($("<span>").text("★"));
    else if (i - 0.5 === roundedRating) stars.append($("<span>").text("⯪"));
    else stars.append($("<span>").text("☆"));
  }
  // item price, rating and purchase button
  const details = $("<div>")
    .addClass("product-details")
    .append($("<h2>").text(`$${item.price.toFixed(2)}`))
    .append(stars);
  stars.append($("<span>").addClass("count").text(item.rating.count));
  const button = $("<button>").addClass("purchase-btn").text("Purchase");
  details.append(button);
  // appends everything to body
  container.append(info, image, details);
  $("body").append(container);

  // buy item logic
  $(button).on("click", function () {
    if (PLAYER_ONE.totalScore >= item.price) {
      PLAYER_ONE.totalScore -= item.price;
      PLAYER_ONE.inventory.push(item.title);
      showNotification(`You have purchased ${item.title}`);
    } else showNotification(`You are missing ${(item.price - PLAYER_ONE.totalScore).toFixed(2)}`);
  });
});

const products = $(".product-container");

const options = {
  threshold: [0, 0.25, 1],
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    const product = $(entry.target);
    const info = product.children(".product-info");
    const image = product.children(".product-image").children("img");
    const detail = product.children(".product-details");

    // loads/unloads image
    if (entry.intersectionRatio > 0) {
      const src = image.data("src");
      image.attr("src", src).addClass("loaded");
    }
    if (entry.intersectionRatio <= 0) image.removeClass("loaded");
    // loads/unloads the rest of the info
    if (entry.intersectionRatio >= 0.25) {
      info.addClass("loaded");
      detail.addClass("loaded");
    }
    if (entry.intersectionRatio < 0.25) {
      info.removeClass("loaded");
      detail.removeClass("loaded");
    }
  });
}, options);

products.each(function () {
  observer.observe(this);
});
// notification when u buy an item
function showNotification(message) {
  const notification = $(".notification");
  notification.text(message).addClass("show");

  setTimeout(() => {
    notification.removeClass("show");
  }, 2000);
}
