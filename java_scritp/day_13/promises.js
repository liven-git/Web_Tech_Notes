const mypromise = new Promise((res, rej) => {
    let ice_cream = false;
    if (ice_cream === true) {
        res("ice_cream mil gai");
    } else {
        rej("ice_cream nahi mili");
    }
});

mypromise
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("always run");
    });



// =================================================================

// featching

// 1. Function to fetch posts
async function fetchingPost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    
    // Check if the HTTP request was successful (status 200-299)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    const posts = await response.json();
    console.log("Post data fetched successfully:", posts.slice(0, 3)); // Showing first 3 for brevity
    return posts;
  } catch (error) {
    console.error("Error fetching post data:", error.message);
  }
}

// 2. Function to fetch comments
async function fetchingComment() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/comments");
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    const comments = await response.json();
    console.log("Comment data fetched successfully:", comments.slice(0, 3)); // Showing first 3 for brevity
    return comments;
  } catch (error) {
    console.error("Error fetching comment data:", error.message);
  }
}

// 3. Execution Function: Run both fetches simultaneously using Promise.all
async function runAllFetches() {
  console.log("Starting network requests...\n");
  
  // Runs both fetch operations concurrently
  const [posts, comments] = await Promise.all([
    fetchingPost(),
    fetchingComment()
  ]);

  console.log("\n--- Summary ---");
  console.log(`Total Posts Received: ${posts ? posts.length : 0}`);
  console.log(`Total Comments Received: ${comments ? comments.length : 0}`);
}

// Execute the code
runAllFetches();

