import "./Reviews.css"
function Reviews() {
  return (
    <div className="content">
      <h2 align="center">Music Melody Reviews</h2>

      <p>
        Share your thoughts and feedback! Rate music tracks, albums, and podcasts to help creators improve and guide fellow listeners.
      </p>

      <section>
        <h3> What You Can Do</h3>
        <ul>
          <li>Write detailed reviews for songs, albums, and podcasts</li>
          <li>Give ratings using a 1-5 star system</li>
          <li>Read reviews from other users to discover trending content</li>
          <li>Engage with the community by liking or replying to reviews</li>
          <li>Receive personalized content recommendations based on your reviews</li>
        </ul>
      </section>

      <section>
        <h3>📌 Key Features</h3>
        <ul>
          <li>Moderated reviews to maintain a respectful and safe environment</li>
          <li>Easy navigation to search and filter reviews</li>
          <li>Track your review history and interactions</li>
          <li>Insights and trending charts based on user reviews</li>
        </ul>
      </section>
    </div>
  );
}

export default Reviews;
