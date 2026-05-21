import { fetchComments } from "./modules/api.js";
import { updateComments } from "./modules/comments.js";
import { renderComments } from "./modules/renderComments.js";

export const fetchAndRenderComments = (isFirst) => {
  if (isFirst) {
    document.querySelector(".container").innerHTML = "<p>Загружаю...</p>";
  }
  fetchComments().then((data) => {
    updateComments(data);
    renderComments();
  });
};

fetchAndRenderComments(true);
