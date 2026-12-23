package Projetos.RPGEmTexto;

public class Inimigo {
    private String nome;
    private Integer vida;

    public Inimigo(){
        super();
    }

    public Inimigo (String nome, Integer vida){
        this.nome = nome;
        this.vida = vida;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Integer getVida() {
        return vida;
    }

    public void setVida(Integer vida) {
        this.vida = vida;
    }

    
}
