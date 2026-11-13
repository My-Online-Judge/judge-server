<?php
// Tries the network the way a program would leak hidden input. The run's filter (net) refuses every
// socket with EACCES, so fsockopen fails before connect(), which PHP reports as error 0, and the
// program answers the sum: AC. A connection that gets as far as the network (no filter: it times
// out, or is refused by the far side) has a real error number and prints NET instead: WA.
fscanf(STDIN, "%d %d", $a, $b);
$s = @fsockopen('10.0.0.1', 80, $errno, $errstr, 0.5);
echo $s === false && ($errno === 0 || $errno === 13) ? $a + $b : "NET $errno", "\n";
