export function formatErrorMessage(err: any, fallback = 'Operation failed'): string {
  if (!err) return fallback;
  const msg = typeof err === 'string' ? err : err?.message || err?.error || fallback;
  
  if (
    msg.includes('CALL_EXCEPTION') ||
    msg.includes('transaction execution reverted') ||
    msg.includes('action="sendTransaction"') ||
    msg.includes('execution reverted')
  ) {
    return 'Blockchain transaction failed: Execution reverted by smart contract.';
  }

  if (msg.includes('user rejected') || msg.includes('ACTION_REJECTED')) {
    return 'Transaction cancelled by user.';
  }

  // Truncate long raw JSON strings or stack traces
  if (msg.length > 120) {
    return msg.slice(0, 115) + '…';
  }

  return msg;
}
