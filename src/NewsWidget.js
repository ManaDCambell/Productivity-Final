import React from "react";

function NewsWidget({ news }) {
  return (
    <div>
      <h3>Top Headlines</h3>
      <ul>
        {news.map((item, index) => (
          <li key={index}>
            <a href={item.url} target="_blank" rel="noreferrer">
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NewsWidget;