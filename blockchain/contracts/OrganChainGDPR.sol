// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title OrganChainGDPR
 * @dev GDPR & HIPAA compliant version of OrganChain smart contract.
 * Replaces plaintext PII (names) with cryptographic hashes to secure sensitive patient data on-chain.
 */
contract OrganChainGDPR {
    address public owner;

    struct Record {
        bool exists;
        string id;
        bytes32 patientHash; // Cryptographic hash: keccak256(abi.encodePacked(id, name, hospitalName, salt))
        string organ;
        string bloodGroup;
        uint256 timestamp;
    }

    mapping(string => Record) private donors;
    mapping(string => Record) private recipients;

    event DonorVerified(string indexed id, bytes32 indexed patientHash, string organ, string bloodGroup, uint256 timestamp);
    event RecipientVerified(string indexed id, bytes32 indexed patientHash, string organ, string bloodGroup, uint256 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev Verifies a donor on-chain with a private hash instead of a plaintext name.
     */
    function verifyDonor(
        string calldata _id,
        bytes32 _patientHash,
        string calldata _organ,
        string calldata _bloodGroup
    ) external onlyOwner {
        require(!donors[_id].exists, "Donor already verified on-chain");
        donors[_id] = Record(true, _id, _patientHash, _organ, _bloodGroup, block.timestamp);
        emit DonorVerified(_id, _patientHash, _organ, _bloodGroup, block.timestamp);
    }

    /**
     * @dev Verifies a recipient on-chain with a private hash instead of a plaintext name.
     */
    function verifyRecipient(
        string calldata _id,
        bytes32 _patientHash,
        string calldata _organ,
        string calldata _bloodGroup
    ) external onlyOwner {
        require(!recipients[_id].exists, "Recipient already verified on-chain");
        recipients[_id] = Record(true, _id, _patientHash, _organ, _bloodGroup, block.timestamp);
        emit RecipientVerified(_id, _patientHash, _organ, _bloodGroup, block.timestamp);
    }

    /**
     * @dev Returns the donor details.
     */
    function getDonor(string calldata _id) external view returns (
        bool exists,
        string memory id,
        bytes32 patientHash,
        string memory organ,
        string memory bloodGroup,
        uint256 timestamp
    ) {
        Record memory r = donors[_id];
        return (r.exists, r.id, r.patientHash, r.organ, r.bloodGroup, r.timestamp);
    }

    /**
     * @dev Returns the recipient details.
     */
    function getRecipient(string calldata _id) external view returns (
        bool exists,
        string memory id,
        bytes32 patientHash,
        string memory organ,
        string memory bloodGroup,
        uint256 timestamp
    ) {
        Record memory r = recipients[_id];
        return (r.exists, r.id, r.patientHash, r.organ, r.bloodGroup, r.timestamp);
    }
}
