
CREATE DATABASE social_app;
USE social_app;


CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE stories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_challenge BOOLEAN DEFAULT FALSE, -- pour savoir si c'est une histoire du défi
    is_expire BOOLEAN DEFAULT FALSE, -- pour savoir si c'est une histoire actuelle (ou ancien)////////////////////////////////////////////
    FOREIGN KEY (user_id) REFERENCES users(id)
);


CREATE TABLE likes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    story_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (story_id) REFERENCES stories(id),
    UNIQUE (user_id, story_id) -- Un like par utilisateur par histoire
);

CREATE TABLE votes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    story_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (story_id) REFERENCES stories(id),
    UNIQUE (user_id, story_id) -- Un vote par utilisateur par histoire
);


CREATE TABLE challenges (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    word_limit INT, -- Limite de mots pour ce défi
    required_word VARCHAR(255), -- Mot imposé dans l'histoire
    start_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


CREATE TABLE story_challenges (
    id INT AUTO_INCREMENT PRIMARY KEY,
    story_id INT NOT NULL,
    challenge_id INT NOT NULL,
    FOREIGN KEY (story_id) REFERENCES stories(id),
    FOREIGN KEY (challenge_id) REFERENCES challenges(id)
);


CREATE TABLE trophies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type ENUM('normal', 'challenge') NOT NULL, -- 'normal' ou 'challenge'
    awarded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);


CREATE TABLE story_votes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    story_id INT NOT NULL,
    vote_type ENUM('normal', 'challenge') NOT NULL, -- Type de vote (normal ou défi)
    winner_user_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (story_id) REFERENCES stories(id),
    FOREIGN KEY (winner_user_id) REFERENCES users(id)
);


-- Table pour les commentaires
CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    story_id INT NOT NULL,
    user_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (story_id) REFERENCES stories(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);


CREATE TABLE challenge_words (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mot VARCHAR(255) NOT NULL,
    nombre_mot INT NOT NULL,
    is_expire BOOLEAN DEFAULT FALSE
);
