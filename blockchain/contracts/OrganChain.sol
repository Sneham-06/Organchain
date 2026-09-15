// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract OrganChain {
    address public owner;

    struct Record {
        bool exists;
        string id;
        string name;
        string organ;
        string bloodGroup;
        uint256 timestamp;
    }

    mapping(string => Record) private donors;
    mapping(string => Record) private recipients;

    event DonorVerified(string indexed id, string name, string organ, string bloodGroup, uint256 timestamp);
    event RecipientVerified(string indexed id, string name, string organ, string bloodGroup, uint256 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function verifyDonor(
        string calldata _id,
        string calldata _name,
        string calldata _organ,
        string calldata _bloodGroup
    ) external onlyOwner {
        require(!donors[_id].exists, "Donor already verified on-chain");
        donors[_id] = Record(true, _id, _name, _organ, _bloodGroup, block.timestamp);
        emit DonorVerified(_id, _name, _organ, _bloodGroup, block.timestamp);
    }

    function verifyRecipient(
        string calldata _id,
        string calldata _name,
        string calldata _organ,
        string calldata _bloodGroup
    ) external onlyOwner {
        require(!recipients[_id].exists, "Recipient already verified on-chain");
        recipients[_id] = Record(true, _id, _name, _organ, _bloodGroup, block.timestamp);
        emit RecipientVerified(_id, _name, _organ, _bloodGroup, block.timestamp);
    }

    function getDonor(string calldata _id) external view returns (
        bool exists,
        string memory id,
        string memory name,
        string memory organ,
        string memory bloodGroup,
        uint256 timestamp
    ) {
        Record memory r = donors[_id];
        return (r.exists, r.id, r.name, r.organ, r.bloodGroup, r.timestamp);
    }

    function getRecipient(string calldata _id) external view returns (
        bool exists,
        string memory id,
        string memory name,
        string memory organ,
        string memory bloodGroup,
        uint256 timestamp
    ) {
        Record memory r = recipients[_id];
        return (r.exists, r.id, r.name, r.organ, r.bloodGroup, r.timestamp);
    }
}
