<?php

if (!function_exists('dev')) {
    /**
     * Debug helper - Dumps a value formatted for either CLI or Browser.
     *
     * @param mixed  $val  Value to dump
     * @param bool   $die  Whether to halt execution after output
     * @param string $str  Optional label to display above the dump
     */
    function dev($val, bool $die = true, string $str = '')
    {
        $isCLI = is_cli();
        
        if ($isCLI) {
            // CLI output
            if ($str !== '') {
                echo strtoupper($str) . ":\n";
            }
            print_r($val);
            echo "\n-------------------------\n";

            if ($die) {
                exit("END\n");
            }
        } else {
            // Browser output (HTML)
            echo '<div style="background:#f4f4f4;border:1px solid #ccc;padding:10px;margin:10px 0;">';
            if ($str !== '') {
                echo "<strong>$str</strong><br>";
            }
            echo "<pre>";
            print_r($val);
            echo "</pre>";
            echo "<hr style='border-top: 1px dashed #aaa;'>";

            if ($die) {
                die('<strong>END</strong></div>');
            }

            echo '</div>';
        }
    }
}



if (!function_exists('devfatal')) {
    function devfatal($val, string $str = '')
    {
        $msg = "devfatal ->\n" . $str . "\n" . print_r($val, true);
        log_message('critical', $msg); // 'critical' = fatal-like severity
    }
}
