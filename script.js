const wordEl = document.getElementById('word');
const wrongLettersEl = document.getElementById('wrong-letters');
const playAgainBtn = document.getElementById('play-button');
const popup = document.getElementById('popup-container');
const notification = document.getElementById('notification-container');
const finalMessage = document.getElementById('final-message');
const finalMessageRevealWord = document.getElementById('final-message-reveal-word');
const hintEl = document.getElementById('hint');

const figureParts = document.querySelectorAll('.figure-part');

const words = ['abubakar', 'football', 'pacifist', 'boots', 'gun', 'class',
'spiderman', 'cricket', 'game', 'hangaroo', 'project','alhamdulilah', 'web', 'programming', 
'goat', 'vscode', 'information', 'engineering', 'technology', 'ghost', 'table', 'house'];

const hints = {
	abubakar: 'A common male name',
	football: 'A popular sport played worldwide',
	pacifist: 'Someone who opposes war or violence',
	boots: 'Footwear that covers the foot and ankle',
	gun: 'A weapon that shoots bullets',
	class: 'A group of students in a school',
	spiderman: 'A superhero known for climbing walls',
	cricket: 'A sport played with a bat and ball',
	game: 'An activity one engages in for amusement',
	hangaroo: 'A variation of hangman with a kangaroo',
	project: 'A planned set of tasks to achieve a goal',
	alhamdulilah: 'An Arabic phrase meaning "Praise be to God"',
	web: 'A network of fine threads constructed by a spider',
	Programming: 'The process of creating computer software',
	goat: 'An animal or an acronym for "Greatest Of All Time"',
	vscode: 'A popular source-code editor',
	information: 'Data that is processed to be useful',
	engineering: 'The application of science to solve problems',
	technology: 'The application of scientific knowledge for practical purposes',
	ghost: 'A supernatural entity',
	table: 'Furniture with a flat top and one or more legs',
	house: 'A building for human habitation'
  };
  
  let selectedWord = words[Math.floor(Math.random() * words.length)];
  let selectedHint = hints[selectedWord];

let playable = true;

const correctLetters = [];
const wrongLetters = [];



// Show hidden word
function displayWord() {
	wordEl.innerHTML = selectedWord.split('').map(letter => `
	  <span class="letter">
		${correctLetters.includes(letter) ? letter : ''}
	  </span>`).join('');
  
	const innerWord = wordEl.innerText.replace(/[ \n]/g, '');
	hintEl.innerText = `Hint: ${selectedHint}`; // Display the hint
  
	if (innerWord === selectedWord) {
	  finalMessage.innerText = 'Congratulations! You won!';
	  finalMessageRevealWord.innerText = '';
	  popup.style.display = 'flex';
	  playable = false;
	}
  }

// Update the wrong letters
function updateWrongLettersEl() {
	// Display wrong letters
	wrongLettersEl.innerHTML = `
    ${wrongLetters.length > 0 ? '<p>Wrong</p>' : ''}
    ${wrongLetters.map(letter => `<span>${letter}</span>`)}
  `;

	// Display parts
	figureParts.forEach((part, index) => {
		const errors = wrongLetters.length;

		if (index < errors) {
			part.style.display = 'block';
		} else {
			part.style.display = 'none';
		}
	});

	if (wrongLetters.length === figureParts.length) {
		finalMessage.innerText = 'Unfortunately you lost.';
		finalMessageRevealWord.innerText = `The word was: ${selectedWord}`;
		popup.style.display = 'flex';

		playable = false;
	}
}

// Show notification
function showNotification() {
	notification.classList.add('show');

	setTimeout(() => {
		notification.classList.remove('show');
	}, 2000);
}

// Keydown letter press
window.addEventListener('keydown', e => {
	if (playable) {
		if (e.keyCode >= 65 && e.keyCode <= 90) {
			const letter = e.key.toLowerCase();
			if (selectedWord.includes(letter)) {
				if (!correctLetters.includes(letter)) {
					correctLetters.push(letter);

					displayWord();
				} else {
					showNotification();
				}
			} else {
				if (!wrongLetters.includes(letter)) {
					wrongLetters.push(letter);

					updateWrongLettersEl();
				} else {
					showNotification();
				}
			}
		}
	}
});

// Restart game and play again
playAgainBtn.addEventListener('click', () => {
	playable = true;
	correctLetters.splice(0);
	wrongLetters.splice(0);
	selectedWord = words[Math.floor(Math.random() * words.length)];
	selectedHint = hints[selectedWord]; // Update the hint for the new word
	displayWord();
	updateWrongLettersEl();
	popup.style.display = 'none';
  });
displayWord();