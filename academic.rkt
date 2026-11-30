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




