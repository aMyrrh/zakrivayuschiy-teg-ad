const saveButton = document.querySelector('#save-button');
const saveDialog = document.querySelector('#save-dialog');

function openSaveDialog() {
  saveDialog.showModal();
}

saveButton.addEventListener('click', openSaveDialog);

