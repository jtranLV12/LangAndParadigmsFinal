#lang racket
(define alice-grades
'((cs101 95 3)
(cs102 85 3)
(math101 90 3)
(math201 80 3)))

(define bob-grades
'((cs101 75 3)
(math101 65 3)
(cs102 55 3)))

(define charlie-grades
'((cs101 88 3)
(cs102 92 3)
(cs201 85 3)
(math101 78 3)
(math201 90 3)))

(define diana-grades
'((cs101 50 3)
(math101 70 3)))

(define (letter-grade grade)
(cond [(>= grade 90) "A"]
    [(>= grade 80) "B"]
    [(>= grade 70) "C"]
    [(>= grade 60) "D"]
    [else "F"]
)
)

(letter-grade 95)
; "A"
(letter-grade 75)
; "C"
(letter-grade 55)
; "F"

(define (grade-points grade)
(cond [(>= grade 90) 4.0]
    [(>= grade 80) 3.0]
    [(>= grade 70) 2.0]
    [(>= grade 60) 1.0]
    [else 0.0]))

(grade-points 95)
; 4.0
(grade-points 85)
; 3.0
(grade-points 55)
; 0.0

(define (count-courses records)
    (if (empty? records) 0
    (+ 1 (count-courses (rest records)))))

(count-courses alice-grades)
; 4

(define (total-credits records)
    (if (empty? records) 0
    (+ (third (first records))
    (total-credits (rest records)))
)
)
(total-credits bob-grades)
; 9

(define (earned-credits records)
    (if (empty? records) 0
    (if (>= (second (first records)) 60)
    (+ (third (first records))
    (earned-credits (rest records)))
    (earned-credits (rest records))))
)
(earned-credits bob-grades)
; 6

(count-courses '())
; 0
(total-credits '())
; 0
(earned-credits '())
; 0

(define (extract-grades records)
    (map (lambda (record) (second record)) records)
)
(extract-grades alice-grades)
; '(95 85 90 80)

(define (passed-courses records)
    (filter (lambda (record) (>= (second record) 60)) records)
)
(passed-courses bob-grades)
;

(define (failed-courses records)
    (filter (lambda (record) (<= (second record) 60)) records)
)
(failed-courses bob-grades)
; '((cs102 55 3))

(define (honor-courses records)
    (filter (lambda (record) (>= (second record) 90)) records)
)
(honor-courses alice-grades)
; '((cs101 95 3) (math101 90 3))


(define (calculate-average records)
  (if (empty? records) 0
        (exact->inexact
      (/ (foldl + 0 (map (lambda (record) (second record)) records))
        (length records))))
)
(calculate-average alice-grades)
; 87.5

(define (apply-to-grades func records)
    (map (lambda (record) (func (second record))) records)
)
(apply-to-grades
(lambda (grade) (+ grade 5))
alice-grades)
; '(100 90 95 85)

(define (calculate-gpa records)
    (if (empty? records) 0 
        (/ (foldl + 0 (map (lambda (record) (* (grade-points (second record)) (third record))) records))
        (foldl + 0 (map (lambda (record) (third record)) records)))
    )
)
(calculate-gpa alice-grades)
; 3.5

(define (academic-standing records)
(cond [(empty? records) (displayln "No records")]
    [(>= (calculate-gpa records) 4.0) (displayln "Excellent")]
    [(>= (calculate-gpa records) 3.4) (displayln "Good")]
    [(>= (calculate-gpa records) 2.4) (displayln "Satisfactory")]
    [else (displayln "Academic Probation")]))
(academic-standing alice-grades)
; Good

(display "Expected results: Student, Average, GPA, Earned credits, Standing") 
(newline)

(define (record-results records)
    (display (~r (calculate-average records) #:precision '(= 2)))
    (display " ")
    (display (~r (calculate-gpa records) #:precision '(= 2)))
    (display " ")
    (display (earned-credits records))
    (display " ")
    (display (academic-standing records))
    (newline)
)
(display "Alice ")
(record-results alice-grades)
(display "Bob ")
(record-results bob-grades)
(display "Charlie ")
(record-results charlie-grades)
(display "Diana ")
(record-results diana-grades)
