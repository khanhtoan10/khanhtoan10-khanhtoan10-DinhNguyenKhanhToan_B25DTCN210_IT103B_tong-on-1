let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editId = null;


function renderTable(data = songs) {
  let html = "";

  data.forEach((song) => {
    html += `
      <tr>
        <td>${song.id}</td>
        <td>${song.title}</td>
        <td>${song.artist}</td>
        <td>
          <button onclick="editSong(${song.id})">Sửa</button>
          <button onclick="deleteSong(${song.id})">Xóa</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("songTable").innerHTML = html;
}


function handleSubmit() {
  let title = document.getElementById("title").value.trim();
  let artist = document.getElementById("artist").value.trim();


  if (title === "" || artist === "") {
    alert("Không được để trống");
    return;
  }


  if (editId !== null) {
    songs = songs.map((song) =>
      song.id === editId ? { ...song, title, artist } : song
    );

    editId = null;
    document.getElementById("formTitle").innerText = "🎵 Thêm bài hát";
    document.getElementById("submitBtn").innerText = "Thêm";
  } else {
 

    let newSong = {
      id: songs.length ? songs[songs.length - 1].id + 1 : 1,
      title,
      artist,
    };

    songs.push(newSong);
  }

  localStorage.setItem("songs", JSON.stringify(songs));

  document.getElementById("title").value = "";
  document.getElementById("artist").value = "";

  renderTable();
}


function editSong(id) {
  let song = songs.find((s) => s.id === id);

  document.getElementById("title").value = song.title;
  document.getElementById("artist").value = song.artist;

  document.getElementById("formTitle").innerText = "✏️ Sửa bài hát";
  document.getElementById("submitBtn").innerText = "Cập nhật";

  editId = id;
}


function deleteSong(id) {
  if (confirm("Bạn có chắc muốn xóa?")) {
    songs = songs.filter((song) => song.id !== id);

    localStorage.setItem("songs", JSON.stringify(songs));

    renderTable();
  }
}


function searchSong() {
  let keyword = document.getElementById("search").value.toLowerCase();

  let filtered = songs.filter((song) =>
    song.title.toLowerCase().includes(keyword)
  );

  renderTable(filtered);
}


renderTable();