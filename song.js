// Optional: Yahan sirf Google YouTube Data API v3 Key ("AIza..." se start hone wali) hi daalein.
// Aapki purani value ("...apps.googleusercontent.com") OAuth Client ID thi, isliye agar real API key na ho to ise khali "" chhod dein.
window.YOUTUBE_API_KEY = "1069859940263-26einsknmnsu5f48n11t0ki9j9m311b8.apps.googleusercontent.com";

// Top Artists: Channel ID ya @handle daalein.
// Artist ki Profile Image, Name aur saare Songs YouTube se automatically update honge.
window.artistChannels = [
  {
    channelId: "UCxcsKK4pCeDNPgsmsQ44SFg",
    artistName: "Kavita Cassette",
    category: "Meena Geet"
  },
  {
    handle: "@tseries",
    channelId: "UCq-Fj5jknLsUf-MWSy4_brA",
    artistName: "T-Series",
    category: "Bollywood Hits"
  },
  {
    handle: "@SonyMusicIndia",
    channelId: "UC56gTxNs4f9xZ7Pa2i5xNzg",
    artistName: "Sony Music India",
    category: "Romantic Hits"
  },
  {
    handle: "@ZeeMusicCompany",
    channelId: "UCFFbwnve3yF62-tVXkTyHqg",
    artistName: "Zee Music Company",
    category: "Trending Hits"
  }
];

// Auto Categories: Har category ke songs, thumbnails aur titles YouTube se automatically update honge.
window.autoCategories = [
  {
    name: "Trending Hits",
    query: "latest hindi hit songs 2026"
  },
  {
    name: "Bollywood Hits",
    query: "bollywood superhit video songs"
  },
  {
    name: "Meena Geet",
    query: "new meena geet song"
  },
  {
    name: "Romantic Hits",
    query: "best romantic hindi songs"
  },
  {
    name: "Movie Songs",
    query: "new hindi movie songs"
  }
];


// Kuwal Music Songs Database
window.songsDatabase = [
      { id: "fSUdV70myUw", title: "", artist: "", type: "yt", ytId: "fSUdV70myUw", categories: ["singer Vishnu Kuagoan", "Meena Geet"] },
      { id: "wnyDgh7bjOU", title: "", artist: "", type: "yt", ytId: "wnyDgh7bjOU", categories: ["singer Vishnu Kuagoan", "Meena Geet"] },
      { id: "kYiau8fy0rA", title: "", artist: "", type: "yt", ytId: "kYiau8fy0rA", categories: ["singer Vishnu Kuagoan", "Meena Geet"] },
      { id: "fjLvdDJIU00", title: "", artist: "", type: "yt", ytId: "fjLvdDJIU00", categories: ["singer Vishnu Kuagoan", "Meena Geet"] },
      { id: "4IBByX01wYI", title: "", artist: "", type: "yt", ytId: "4IBByX01wYI", categories: ["singer Vishnu Kuagoan", "Meena Geet"] },
      { id: "ZddA4b8rj5g", title: "", artist: "", type: "yt", ytId: "ZddA4b8rj5g", categories: ["singer Vishnu Kuagoan", "Meena Geet"] },
      
      { id: "NE3SWh9_vR4", title: "", artist: "", type: "yt", ytId: "NE3SWh9_vR4", categories: ["Aarti", "Good"] },
      { id: "3ucCEjXS9n8", title: "", artist: "", type: "yt", ytId: "3ucCEjXS9n8", categories: ["Aarti", "Good"] },
      { id: "-2-gMCFgVC8", title: "", artist: "", type: "yt", ytId: "-2-gMCFgVC8", categories: ["Aarti", "Good"] },
      
      { id: "aBPIfN5fHO4", title: "Blank Space", artist: "Taylor Swift", type: "yt", ytId: "aBPIfN5fHO4", categories: ["Recently Played", "English Pop"] },
      { id: "fKopy74weus", title: "Girlfriend", artist: "Jass Manak", type: "yt", ytId: "fKopy74weus", categories: ["Fresh Hits", "Punjabi Vibes"] },
      { id: "k4yXQkGLeAA", title: "Paaro", artist: "Aditya Rikhari", type: "yt", ytId: "k4yXQkGLeAA", categories: ["Fresh Hits", "Indie Melodies"] },
      { id: "kJQP7kiw5Fk", title: "Despacito", artist: "Luis Fonsi", type: "yt", ytId: "kJQP7kiw5Fk", categories: ["Top Genres & Moods", "Trending Hits"] }
    ];
    
    
    
// Yahan UC ID ya direct @handle add kar sakte hain
/*
window.artistChannels = [
  {
    channelId: "UCxcsKK4pCeDNPgsmsQ44SFg", // Kavita Cassette Channel ID
    artistName: "Kavita Cassette",
    category: "Meena Geet"
  },
  {
    handle: "@kavitacassette", // Direct @ Handle bhi supported hai
    artistName: "Kavita Cassette",
    category: "Meena Geet"
  },
  {
    channelId: "UCq-Fj5jknLsUf-MWSy4_brA", // Vishnu Kuagoan Channel ID
    artistName: "Vishnu Kuagoan",
    category: "Meena Geet"
  }
];
*/

// Optional: Manual songs agar alag se kuch add karna chahein
// window.songsDatabase = [];