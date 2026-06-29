// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Election {

    struct Candidate {
        uint id;
        string name;
        uint voteCount;
    }

    struct VoteRecord {
        address voter;
        uint candidateId;
        uint timestamp;
    }

    address public owner;

    uint public candidateCount;

    mapping(uint => Candidate) public candidates;

    mapping(address => bool) public hasVoted;

    VoteRecord[] public voteHistory;

    event VoteCast(
        address indexed voter,
        uint indexed candidateId
    );

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner allowed");
        _;
    }

    function addCandidate(string memory _name)
        public
        onlyOwner
    {
        candidateCount++;

        candidates[candidateCount] = Candidate(
            candidateCount,
            _name,
            0
        );
    }

    function vote(uint _candidateId)
        public
    {
        require(
            !hasVoted[msg.sender],
            "You have already voted."
        );

        require(
            _candidateId > 0 &&
            _candidateId <= candidateCount,
            "Invalid candidate."
        );

        hasVoted[msg.sender] = true;

        candidates[_candidateId].voteCount++;

        voteHistory.push(
            VoteRecord(
                msg.sender,
                _candidateId,
                block.timestamp
            )
        );

        emit VoteCast(
            msg.sender,
            _candidateId
        );
    }

    function getCandidate(uint _candidateId)
        public
        view
        returns (
            uint,
            string memory,
            uint
        )
    {
        Candidate memory candidate = candidates[_candidateId];

        return (
            candidate.id,
            candidate.name,
            candidate.voteCount
        );
    }

    function getWinner()
        public
        view
        returns (
            uint,
            string memory,
            uint
        )
    {
        uint winnerId = 1;

        for (
            uint i = 2;
            i <= candidateCount;
            i++
        ) {
            if (
                candidates[i].voteCount >
                candidates[winnerId].voteCount
            ) {
                winnerId = i;
            }
        }

        Candidate memory winner = candidates[winnerId];

        return (
            winner.id,
            winner.name,
            winner.voteCount
        );
    }

    function getVoteHistoryCount()
        public
        view
        returns (uint)
    {
        return voteHistory.length;
    }

    function getVoteRecord(uint index)
        public
        view
        returns (
            address,
            uint,
            uint
        )
    {
        VoteRecord memory record = voteHistory[index];

        return (
            record.voter,
            record.candidateId,
            record.timestamp
        );
    }
}