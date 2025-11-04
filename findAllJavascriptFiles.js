async function findAllJavascriptFiles(folder, callback) {
  const result = [];

  const gatherFiles = async (folder) => {
    const size = await getSize(folder);
    for (let i = 0; i < size; i++) {
      let item = await getItem(folder, i);
      if (typeof item === "string" && item.endsWith(".js")) {
        result.push(item);
      } else if (item instanceof Folder) {
        await gatherFiles(item);
      }
    }
  };

  await gatherFiles(folder);
  callback(result);
}

function getSize(folder) {
  return new Promise((resolve) => {
    folder.size((size) => resolve(size));
  });
}

function getItem(folder, n) {
  return new Promise((resolve) => {
    folder.read(n, (item) => {
      resolve(item);
    });
  });
}
