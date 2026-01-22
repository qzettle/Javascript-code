let count=0
function cardCounter(card){
  switch(card){
    case 2:
    case 3:
    case 4:
    case 5:
    case 6:

    count++;
    break;
    case 7:
    case 8:
    case 9:
    break;
    case 10:
    case "J":
    case "Q":
    case "K":
    case "A":
    count--;
    break; 
  }
  if (count > 0){
  return console.log(`${count} Bet`)}
  else if (count <= 0){
  return console.log(` ${count} Hold`)}
}
cardCounter(7)
cardCounter(8)
cardCounter(9)