import { comments } from "./comments.js";
import { token, name } from "./api.js";
import {
  initLikeListener,
  initCommentElementListener,
  initAddCommentListener,
} from "./initListeners.js";
import { renderLogin } from "./renderLogin.js";

export const renderComments = () => {
  console.log("It works!");
  const container = document.querySelector(".container");
  console.log(comments);
  const commentsHtml = comments
    .map((comment, index) => {
      return `<li class="comment" data-index="${index}"">
        <div class="comment-header">
            <div>${comment.name}</div>
            <div>${comment.date.toLocaleDateString()}</div>
          </div>
          <div class="comment-body">
            <div class="comment-text">
              ${comment.text}
            </div>
          </div>
          <div class="comment-footer">
            <div class="likes">
              <span class="likes-counter">${comment.likes}</span>
              <button data-index="${index}" class="like-button ${comment.isLiked ? "-active-like" : ""}"></button>
            </div>
          </div>
          </li>`;
    })
    .join("");

  const addCommentsHTML = `
      <div class="add-form">
        <input
          type="text"
          class="add-form-name"
          placeholder="Введите ваше имя"
          readonly
          value = "${name}"
        />
        <textarea
          type="textarea"
          class="add-form-text"
          placeholder="Введите ваш коментарий"
          rows="4"
        ></textarea>
        <div class="add-form-row">
          <button class="add-form-button">Написать</button>
        </div>
      </div>
      <div class="form-loading" style="display: none; margin-top: 20px">
        Комментарий добавляется...
      </div> 
    `;
  const linkToLoginText = `<p>чтобы отправить комментарий, <span class = "link-login">войдите</span> </p>`;
  container.innerHTML = `
      <ul class="comments">${commentsHtml}</ul>
      ${token ? addCommentsHTML : linkToLoginText}
    `;

  if (token) {
    initLikeListener();
    initCommentElementListener();
    initAddCommentListener();
  } else {
    document.querySelector(".link-login").addEventListener("click", () => {
      renderLogin();
    });
  }
};
