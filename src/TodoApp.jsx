import { useSelector, useDispatch } from "react-redux";
import { tambahTugas, hapusSemua } from "./todoSlice";

export default function TodoApp() {
  const dispatch = useDispatch();
  const listTugas = useSelector((state) => state.todo.listTugas);

  const handleTambah = () => {
    dispatch(tambahTugas(prompt("masukan tugas")));
  };

  const handleHapus = () => {
    dispatch(hapusSemua());
  };

  return (
    <div>
      <h1>Daftar Tugas</h1>

      <button onClick={handleTambah}>
        Tambah Tugas Belajar
      </button>

      <button onClick={handleHapus}>
        Bersihkan Semua
      </button>

      <ul>
        {listTugas.map((tugas, index) => (
          <li key={index}>{tugas}</li>
        ))}
      </ul>
    </div>
  );
}