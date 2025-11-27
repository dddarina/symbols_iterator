class Team {
  constructor() {
    this.members = new Set();
  }

  add(character) {
    if (this.members.has(character)) {
      throw new Error('Персонаж уже в команде');
    }
    this.members.add(character);
  }

  addAll(...characters) {
    characters.forEach(character => {
      try {
        this.add(character);
      } catch (error) {
        console.log(error);
      }
    });
  }

  toArray() {
    return Array.from(this.members);
  }

  [Symbol.iterator]() {
    let current = 0;
    const members = this.toArray();
    
    return {
      next() {
        if (current < members.length) {
          return {
            done: false,
            value: members[current++]
          };
        }
        return {
          done: true
        };
      }
    };
  }
}

const team = new Team();

const archer = {
  name: 'Лучник',
  type: 'Bowman',
  health: 50,
  level: 1,
  attack: 40,
  defence: 10
};

const swordsman = {
  name: 'Мечник',
  type: 'Swordsman',
  health: 70,
  level: 1,
  attack: 30,
  defence: 25
};

team.add(archer);
team.add(swordsman);

console.log('Итерация по команде:');
for (const character of team) {
  console.log(`${character.name} (${character.type}): здоровье ${character.health}, атака ${character.attack}`);
}
