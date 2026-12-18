// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
//! One log line on stderr, prefixed with local wall-clock time: the server's
//! journal can then date a burst of errors.

pub fn log(line: &str) {
    eprintln!("{} {line}", chrono::Local::now().format("%Y-%m-%d %H:%M:%S"));
}
