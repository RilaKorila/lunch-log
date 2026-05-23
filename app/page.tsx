"use client";

import { useState } from "react";

type Post = {
  id: string;
  author: string;
  text: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      author: "カフェ・ラ・ロシュ",
      text: "週替わりパスタランチの『ナスとベーコンのトマトソースパスタ』を食べてきました！🍅 モチモチの生パスタにコクのあるトマトソースがよく絡んで最高。セットのサラダと自家製フォカッチャも付いて大満足でした！🍕",
      createdAt: "2026-05-24 12:30",
      likes: 12,
    },
    {
      id: "2",
      author: "大衆食堂 しばらく",
      text: "今日のランチはガッツリ気分だったので『チキン南蛮定食』を注文！🍗 カリッと揚がったジューシーな鶏肉に、自家製の具だくさんタルタルソースがたっぷりかかっていてご飯が進みまくります。これで850円はコスパ最強すぎる…！😋",
      createdAt: "2026-05-23 13:15",
      likes: 8,
    },
    {
      id: "3",
      author: "和食処 みやび",
      text: "お昼休みに少し奮発して『お刺身定食』をいただきました。🐟 マグロ、タイ、サーモンがどれも新鮮でプリプリ！小鉢の煮物もホッとする優しい味付けで、とても癒される贅沢ランチでした。午後のお仕事も頑張れそうです！✨",
      createdAt: "2026-05-22 12:05",
      likes: 15,
    },
  ]);

  const handleLike = (id: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === id) {
          const isLiked = !post.isLiked;
          return {
            ...post,
            isLiked,
            likes: isLiked ? post.likes + 1 : post.likes - 1,
          };
        }
        return post;
      })
    );
  };

  return (
    <div className="container">
      <nav className="app-navbar">
        <div className="navbar-logo-wrapper">
          <span className="logo-emoji">🍔</span>
          <span className="app-logo">LunchLog</span>
        </div>
        <span className="app-subtitle">美味しいランチの記録・共有SNS</span>
      </nav>

      <main className="timeline">
        {posts.map((post) => (
          <article key={post.id} className="post-card">
            <div className="post-header">
              <span className="post-author-badge">
                📍 {post.author}
              </span>
              <time className="post-date">{post.createdAt}</time>
            </div>
            
            <p className="post-text">{post.text}</p>
            
            <div className="post-footer">
              <button 
                className={`like-button ${post.isLiked ? "liked" : ""}`}
                onClick={() => handleLike(post.id)}
              >
                <span className="like-icon">{post.isLiked ? "❤️" : "🤍"}</span>
                <span>{post.likes} いいね</span>
              </button>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}

