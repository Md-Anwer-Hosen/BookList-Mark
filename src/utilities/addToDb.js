const getStoredBook = () => {
  const storeBookSTR = localStorage.getItem("readList");
  if (storeBookSTR) {
    return JSON.parse(storeBookSTR);
  } else {
    return [];
  }
};

const addToStoreDb = (id) => {
  const storeBookData = getStoredBook();

  if (storeBookData.includes(id)) {
    alert("Data Already Exist");
  } else {
    storeBookData.push(id);
    localStorage.setItem("readList", JSON.stringify(storeBookData));
    alert("Book added to Read List!");
  }
};

export { addToStoreDb, getStoredBook };
