// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns(bool);
    function transferFrom(address from, address to, uint256 amount) external returns(bool);
    function balanceOf(address account) external returns(uint256);
}

contract TokenStakingVault {
    error ZeroDepositAmount();
    error InsufficientStakedBalance(uint256 avilable, uint256 requested);
    error TokenTransferFailed();

    event Staked(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);

    IERC20 public immutable stakingToken;

    mapping(address => uint256) private s_stackedBalances;
    uint256 public totalStacked;

    constructor(address _stakingTokenAddress) {
        stakingToken = IERC20(_stakingTokenAddress);
    }

    function stake(uint256 _amount) external {
        if(_amount == 0) revert ZeroDepositAmount();

        // Update internal state
        s_stackedBalances[msg.sender] += _amount;
        totalStacked += _amount;
        emit Staked(msg.sender, _amount);

        // Transfer token from user to contract vault
        bool success = stakingToken.transferFrom(msg.sender, address(this), _amount);
        if(!success) revert TokenTransferFailed();
    }

    function withdraw(uint256 _amount) external {
        uint256 userBalance = s_stackedBalances[msg.sender];
        if(userBalance < _amount) {
            revert InsufficientStakedBalance(userBalance, _amount);
        }

        // Update state
        s_stackedBalances[msg.sender] -= _amount;
        totalStacked -= _amount;
        emit Withdrawn(msg.sender, _amount);

        // Transfer token to user
        bool success = stakingToken.transfer(msg.sender, _amount);
        if(!success) revert TokenTransferFailed();
    } 

    function getStakedBalance(address _user) external view returns(uint256) {
        return s_stackedBalances[_user];
    }
}