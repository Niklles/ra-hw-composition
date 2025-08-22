/* eslint-disable prefer-const */
import { useState } from 'react';
import SelectTask from './components/selectTask/SelectTask';
import './App.css';
import Card from './components/cards/Card';
import ImageForCard from "./components/cards/ImageForCard";
import YandexPage from './components/decomposition/YandexPage';
import Collapse from './components/Collapse/Collapse';

const card1 = {
  title: 'Заголовок 1',
  text: 'Текст первой карточки',
  button: 'Кнопка 1'
}

const card2 = {
  title: 'Заголовок 2',
  text: 'Текст второй карточки',
  button: 'Кнопка 2'
}

const img = {
  src: 'https://github.com/netology-code/ra16-homeworks/raw/ra-51/composition/cards/assets/card1.png',
  alt: 'Картинка',
};
const CardComponent = () => {
  return(
    <>
      <Card props={ card1 }></Card>
      <Card props={ card2 }>
        <ImageForCard src={ img.src } alt={ img.alt } />
      </Card>
    </>    
  )
}

const text = 'Содержимое, которое можно развернуть или свернуть';

function App() {
  let [ curTask, setCurTask ] = useState('COLLAPSE');
  const tasks = [
    { taskName: 'Карточки', solving: <CardComponent key={'CARD'} />},
    { taskName: 'Декомпозиция.', solving: <YandexPage key={'YANDEX'} />},
    { taskName: 'Collapse', solving: <Collapse expandedLabel={text} collapsedLabel='Кнопка' key={'COLLAPSE'} />}
  ];

  return (
    <>
      <SelectTask tasks={tasks} setTask={(task: string) => setCurTask(curTask = task)} curTask={curTask} />      
      <div>        
        { tasks.filter(task => task.taskName === curTask).map(task => task.solving) }
      </div>
    </>
  )
}

export default App;
