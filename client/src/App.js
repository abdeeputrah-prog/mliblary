import React, { useState, useEffect } from 'react';

function App() {
  const [file, setFile] = useState(null);
  const [sounds, setSounds] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // State untuk pencarian

  const fetchSounds = async () => {
    try {
      const response = await fetch('http://localhost:5000/sounds');
      const data = await response.json();
      setSounds(data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };

  useEffect(() => {
    fetchSounds();
  }, []);

  const handleUpload = async () => {
    if (!file) return alert("Pilih file dulu ya!");
    const formData = new FormData();
    formData.append('sound', file);
    try {
      const response = await fetch('http://localhost:5000/upload', { method: 'POST', body: formData });
      if (response.ok) {
        alert("Berhasil upload!");
        setFile(null);
        fetchSounds();
      }
    } catch (error) {
      alert("Gagal upload.");
    }
  };

  // Logika Filter: Mencari file yang namanya mengandung kata di searchTerm
  const filteredSounds = sounds.filter((s) =>
    s.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        
        <header style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: '#1a73e8', margin: '0' }}>MLiblary 🔊</h1>
          <p style={{ color: '#5f6368' }}>Gudang Sound Meme Favoritmu</p>
        </header>

        {/* INPUT PENCARIAN */}
        <div style={{ marginBottom: '20px' }}>
          <input 
            type="text" 
            placeholder="Cari sound meme... (contoh: wataaa)" 
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box', fontSize: '16px' }}
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>

        {/* Kotak Upload */}
        <div style={{ border: '2px dashed #1a73e8', borderRadius: '10px', padding: '20px', textAlign: 'center', backgroundColor: '#e8f0fe', marginBottom: '30px' }}>
          <input type="file" accept="audio/*" onChange={(e) => setFile(e.target.files[0])} style={{ marginBottom: '10px' }} />
          <button onClick={handleUpload} style={{ padding: '8px 20px', backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Upload</button>
        </div>

        <h2 style={{ fontSize: '18px', color: '#202124' }}>Koleksi Suara ({filteredSounds.length})</h2>
        
        <div style={{ display: 'grid', gap: '15px', marginTop: '20px' }}>
          {filteredSounds.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#9aa0a6' }}>Sound tidak ditemukan...</p>
          ) : (
            filteredSounds.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px', border: '1px solid #e0e0e0', borderRadius: '10px' }}>
                <div style={{ flex: 1, paddingRight: '10px' }}>
                  <span style={{ fontWeight: '600', fontSize: '13px', display: 'block', marginBottom: '5px' }}>{s}</span>
                  <audio controls style={{ height: '30px', width: '100%' }}>
                    <source src={`http://localhost:5000/files/${s}`} type="audio/mpeg" />
                  </audio>
                </div>
                <a href={`http://localhost:5000/files/${s}`} download>
                  <button style={{ padding: '8px 12px', backgroundColor: '#34a853', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Unduh</button>
                </a>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;