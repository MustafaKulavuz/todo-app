const API_URL = "https://todo-backend-mustafa.onrender.com/api/tasks";

// Sayfa yüklenince görevleri çek
document.addEventListener("DOMContentLoaded", fetchTasks);

// 1. Görevleri Listele (READ)
async function fetchTasks() {
  try {
    const res = await fetch(API_URL);
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = ""; // Listeyi temizle

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.innerHTML = `
                <span>${task.description}</span>
                <button class="delete-btn" onclick="deleteTask('${task._id}')">Sil 🗑️</button>
            `;
      list.appendChild(li);
    });
  } catch (err) {
    console.error("Hata:", err);
  }
}

// 2. Yeni Görev Ekle (CREATE)
async function addTask() {
  const input = document.getElementById("taskInput");
  const description = input.value;

  if (!description) return alert("Lütfen bir görev yazın!");

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description }),
    });

    input.value = ""; // Kutuyu temizle
    fetchTasks(); // Listeyi güncelle
  } catch (err) {
    console.error("Ekleme hatası:", err);
  }
}

// 3. Görev Sil (DELETE)
async function deleteTask(id) {
  if (!confirm("Silmek istediğine emin misin?")) return;

  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    fetchTasks(); // Listeyi güncelle
  } catch (err) {
    console.error("Silme hatası:", err);
  }
}
