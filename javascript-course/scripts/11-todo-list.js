const myItem = ['make dinner', 'wash dishes'];

let myItemHTML = '';

function renderTodos() {
  for (let i = 0; i < myItem.length; i++) {
    const item = myItem[i];
    const html = `<p>${item}</p>`;
    myItemHTML += html;
  }

  document.querySelector('.js-myarray-list')
  .innerHTML = myItemHTML;
}

renderTodos()

function addTodo() {
  const inputElement = document.querySelector('.input-name');
  const name = inputElement.value;

  myItem.push(name);
  renderTodos
  console.log(myArray);

  inputElement.value = '';

}