-- Online Voting System PostgreSQL schema

CREATE TABLE IF NOT EXISTS ADMIN (
    admin_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    username VARCHAR(80) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS PARTY (
    party_id SERIAL PRIMARY KEY,
    party_name VARCHAR(120) NOT NULL,
    symbol VARCHAR(255),
    description TEXT
);

CREATE TABLE IF NOT EXISTS POSITION (
    position_id SERIAL PRIMARY KEY,
    position_name VARCHAR(120) NOT NULL,
    description TEXT
);

CREATE TABLE IF NOT EXISTS CONSTITUENCY (
    constituency_id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    state VARCHAR(120) NOT NULL,
    district VARCHAR(120) NOT NULL,
    CONSTRAINT uq_constituency_name_state_district UNIQUE (name, state, district)
);

CREATE TABLE IF NOT EXISTS ELECTION (
    election_id SERIAL PRIMARY KEY,
    election_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'upcoming',
    admin_id INT NOT NULL,
    CONSTRAINT fk_election_admin FOREIGN KEY (admin_id)
        REFERENCES ADMIN(admin_id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS CANDIDATE (
    candidate_id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    bio TEXT,
    photo VARCHAR(255),
    election_id INT NOT NULL,
    party_id INT NOT NULL,
    position_id INT NOT NULL,
    CONSTRAINT fk_candidate_election FOREIGN KEY (election_id)
        REFERENCES ELECTION(election_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_candidate_party FOREIGN KEY (party_id)
        REFERENCES PARTY(party_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_candidate_position FOREIGN KEY (position_id)
        REFERENCES POSITION(position_id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS VOTER (
    voter_id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    address TEXT,
    age INT NOT NULL CHECK (age >= 18),
    register_date TIMESTAMP NOT NULL DEFAULT NOW(),
    constituency_id INT NOT NULL,
    CONSTRAINT fk_voter_constituency FOREIGN KEY (constituency_id)
        REFERENCES CONSTITUENCY(constituency_id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS VOTE (
    vote_id SERIAL PRIMARY KEY,
    voter_id INT NOT NULL,
    election_id INT NOT NULL,
    candidate_id INT NOT NULL,
    vote_time TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_voter_election UNIQUE (voter_id, election_id),
    CONSTRAINT fk_vote_voter FOREIGN KEY (voter_id)
        REFERENCES VOTER(voter_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_vote_election FOREIGN KEY (election_id)
        REFERENCES ELECTION(election_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_vote_candidate FOREIGN KEY (candidate_id)
        REFERENCES CANDIDATE(candidate_id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS RESULT (
    result_id SERIAL PRIMARY KEY,
    election_id INT NOT NULL,
    candidate_id INT NOT NULL,
    total_votes INT NOT NULL DEFAULT 0,
    rank INT,
    percentage NUMERIC(5,2) DEFAULT 0,
    winner_flag BOOLEAN DEFAULT FALSE,
    CONSTRAINT fk_result_election FOREIGN KEY (election_id)
        REFERENCES ELECTION(election_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_result_candidate FOREIGN KEY (candidate_id)
        REFERENCES CANDIDATE(candidate_id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS AUDIT_LOG (
    audit_id SERIAL PRIMARY KEY,
    action VARCHAR(100) NOT NULL,
    entity_name VARCHAR(100) NOT NULL,
    entity_id INT,
    details TEXT,
    admin_id INT,
    voter_id INT,
    election_id INT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_audit_admin FOREIGN KEY (admin_id)
        REFERENCES ADMIN(admin_id)
        ON DELETE SET NULL,
    CONSTRAINT fk_audit_voter FOREIGN KEY (voter_id)
        REFERENCES VOTER(voter_id)
        ON DELETE SET NULL,
    CONSTRAINT fk_audit_election FOREIGN KEY (election_id)
        REFERENCES ELECTION(election_id)
        ON DELETE SET NULL
);

-- Optional seed constituency and admin for quick local testing.
INSERT INTO CONSTITUENCY (name, state, district)
VALUES ('Central Constituency', 'Maharashtra', 'Pune')
ON CONFLICT (name, state, district) DO NOTHING;
