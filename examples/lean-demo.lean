-- Paste into https://live.lean-lang.org/ or run: lean examples/lean-demo.lean
-- First check the proof; then replace "exact Nat.add_comm a b" with "rfl".
-- The latter should fail for arbitrary natural numbers a and b. Restore it.
theorem add_comm_demo (a b : Nat) : a + b = b + a := by
  exact Nat.add_comm a b

#print axioms add_comm_demo
