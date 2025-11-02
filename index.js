
const calculateTotalBalance = (users) =>
  users.reduce((total, user) => total + user.balance, 0);


const users = [
  { name: "Moore Hensley", balance: 2811 },
  { name: "Sharlene Bush", balance: 3821 },
  { name: "Ross Vazquez", balance: 3793 },
  { name: "Elma Head", balance: 2278 },
  { name: "Carey Barr", balance: 3951 },
  { name: "Blackburn Dotson", balance: 1498 },
  { name: "Sheree Anthony", balance: 3764 },
];

console.log(calculateTotalBalance(users));  










const getUsersWithFriend = (users, friendName) =>
  users
    .filter((user) => user.friends.includes(friendName))
    .map((user) => user.name);


const users = [
  {
    name: 'Sharlene Bush',
    friends: ['Briana Decker', 'Goldie Gentry'],
  },
  {
    name: 'Sheree Anthony',
    friends: ['Briana Decker', 'Goldie Gentry'],
  },
  {
    name: 'Elma Head',
    friends: ['Goldie Gentry'],
  },
  {
    name: 'Ross Vazquez',
    friends: ['Marilyn Mcintosh'],
  },
];

console.log(getUsersWithFriend(users, 'Briana Decker')); 
console.log(getUsersWithFriend(users, 'Goldie Gentry')); 








const getNamesSortedByFriendsCount = (users) =>
  [...users]
    .sort((a, b) => a.friends.length - b.friends.length)
    .map((user) => user.name);


const Users = [
  { name: 'Moore Hensley', friends: ['Sharlene Bush'] },
  { name: 'Sharlene Bush', friends: ['Briana Decker', 'Goldie Gentry'] },
  { name: 'Elma Head', friends: ['Goldie Gentry', 'Sheree Anthony'] },
  { name: 'Carey Barr', friends: ['Marilyn Mcintosh', 'Briana Decker', 'Goldie Gentry'] },
  { name: 'Blackburn Dotson', friends: ['Ross Vazquez'] },
  { name: 'Sheree Anthony', friends: ['Briana Decker', 'Goldie Gentry', 'Elma Head'] },
  { name: 'Ross Vazquez', friends: ['Marilyn Mcintosh', 'Sharlene Bush', 'Elma Head', 'Carey Barr'] },
];

console.log(getNamesSortedByFriendsCount(users));







const getSortedUniqueSkills = (users) =>
  [...new Set(users.flatMap((user) => user.skills))].sort();


const users = [
  { name: 'Moore Hensley', skills: ['adipisicing', 'amet', 'anim', 'non'] },
  { name: 'Sharlene Bush', skills: ['tempor', 'mollit', 'commodo', 'veniam'] },
  { name: 'Elma Head', skills: ['lorem', 'ipsum', 'elit', 'veniam'] },
  { name: 'Carey Barr', skills: ['nulla', 'proident', 'culpa', 'nostrud'] },
  { name: 'Blackburn Dotson', skills: ['velit', 'ex', 'irure'] },
  { name: 'Sheree Anthony', skills: ['laborum', 'culpa', 'non', 'mollit'] },
];

console.log(getSortedUniqueSkills(users));
